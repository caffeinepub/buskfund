import Map "mo:core/Map";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";
import Blob "mo:core/Blob";
import Time "mo:core/Time";
import Stripe "stripe/stripe";
import Storage "blob-storage/Storage";
import OutCall "http-outcalls/outcall";
import Nat "mo:core/Nat";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";
import MixinStorage "blob-storage/Mixin";

actor {
  // Persistent state from prefabricated components
  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);
  include MixinStorage();

  // Track if bootstrap admin has been claimed
  stable var bootstrapAdminClaimed : Bool = false;

  // User Profile (required by frontend)
  public type UserProfile = {
    displayName : Text;
    bio : Text;
    avatar : ?Storage.ExternalBlob;
    genres : [Text];
    location : ?Text;
    stripeAccountId : ?Text;
  };

  let userProfiles = Map.empty<Principal, UserProfile>();

  // Required user profile functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    // Public access - anyone can view profiles
    userProfiles.get(user);
  };

  public query func getUserProfileByTextPrincipal(principalText : Text) : async ?UserProfile {
    let principal = Principal.fromText(principalText);
    userProfiles.get(principal);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Public query to fetch all user profiles (admin only)
  public query ({ caller }) func getAllUserProfiles() : async [UserProfile] {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can access all user profiles");
    };
    userProfiles.values().toArray();
  };

  // Media Management
  public type MediaType = { #audio; #video; #liveSession };

  public type MediaItem = {
    artist : Principal;
    title : Text;
    description : Text;
    mediaType : MediaType;
    category : Text;
    media : ?Storage.ExternalBlob;
    externalUrl : ?Text;
    uploadTime : Time.Time;
  };

  let mediaItems = Map.empty<Text, MediaItem>();

  // Create media item
  public shared ({ caller }) func createMediaItem(mediaId : Text, item : MediaItem) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can create media items");
    };
    // Only let artist create their own media
    if (caller != item.artist) {
      Runtime.trap("Unauthorized: Only artist can create their own media");
    };
    mediaItems.add(mediaId, item);
  };

  // Update media item
  public shared ({ caller }) func updateMediaItem(mediaId : Text, item : MediaItem) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can update media items");
    };
    // Only let artist update their own media
    if (caller != item.artist) {
      Runtime.trap("Unauthorized: Only artist can update their own media");
    };
    let existing = mediaItems.get(mediaId);
    switch (existing) {
      case (null) { Runtime.trap("Media item not found") };
      case (?_) { mediaItems.add(mediaId, item) };
    };
  };

  // Delete media item
  public shared ({ caller }) func deleteMediaItem(mediaId : Text) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only authenticated users can delete media items");
    };
    let item = mediaItems.get(mediaId);
    switch (item) {
      case (null) { Runtime.trap("Media item not found") };
      case (?media) {
        if (caller != media.artist) {
          Runtime.trap("Unauthorized: Only artist can delete their own media");
        };
        mediaItems.remove(mediaId);
      };
    };
  };

  // Public query to fetch all media items
  public query func getAllMediaItems() : async [MediaItem] {
    mediaItems.values().toArray();
  };

  // Public query to fetch all media items for an artist (by Principal)
  public query func getMediaByArtist(artist : Principal) : async [MediaItem] {
    mediaItems.values().filter(func(item) { item.artist == artist }).toArray();
  };

  // Public query to fetch all media items for an artist (by Text Principal)
  public query func getMediaByTextArtist(principalText : Text) : async [MediaItem] {
    let principal = Principal.fromText(principalText);
    mediaItems.values().filter(func(item) { item.artist == principal }).toArray();
  };

  // Return media items with their upload times (descending) - newest first
  public query func getAllMediaItemsNewestFirst() : async [MediaItem] {
    let array = mediaItems.values().toArray();
    array.sort(
      func(a, b) {
        if (a.uploadTime < b.uploadTime) { return #greater };
        if (a.uploadTime > b.uploadTime) { return #less };
        #equal;
      }
    );
  };

  // Return paginated media items with their upload times (descending) - newest first
  public query func getMediaItemsPaginated(page : Nat, pageSize : Nat) : async [MediaItem] {
    let sortedArray = (mediaItems.values().toArray()).sort(
      func(a, b) {
        if (a.uploadTime < b.uploadTime) { return #greater };
        if (a.uploadTime > b.uploadTime) { return #less };
        #equal;
      }
    );

    let totalItems = sortedArray.size();
    let startIndex = page * pageSize;
    if (startIndex >= totalItems) {
      return [];
    };

    let endIndex = Nat.min(startIndex + pageSize, totalItems);
    Array.tabulate(
      endIndex - startIndex,
      func(i) { sortedArray[startIndex + i] },
    );
  };

  // Return only audio media items (descending by upload time)
  public query func getAudioMediaItems() : async [MediaItem] {
    let array = mediaItems.values().filter(func(item) { item.mediaType == #audio }).toArray();
    array.sort(
      func(a, b) {
        if (a.uploadTime < b.uploadTime) { return #greater };
        if (a.uploadTime > b.uploadTime) { return #less };
        #equal;
      }
    );
  };

  // Return only video media items (descending by upload time)
  public query func getVideoMediaItems() : async [MediaItem] {
    let array = mediaItems.values().filter(func(item) { item.mediaType == #video }).toArray();
    array.sort(
      func(a, b) {
        if (a.uploadTime < b.uploadTime) { return #greater };
        if (a.uploadTime > b.uploadTime) { return #less };
        #equal;
      }
    );
  };

  // Return only live session media items (descending by upload time)
  public query func getLiveSessionMediaItems() : async [MediaItem] {
    let array = mediaItems.values().filter(func(item) { item.mediaType == #liveSession }).toArray();
    array.sort(
      func(a, b) {
        if (a.uploadTime < b.uploadTime) { return #greater };
        if (a.uploadTime > b.uploadTime) { return #less };
        #equal;
      }
    );
  };

  // Stripe Integration
  let platformFeePercent : Nat = 10;
  var platformStripeConfig : ?Stripe.StripeConfiguration = null;

  func getStripeConfiguration() : Stripe.StripeConfiguration {
    switch (platformStripeConfig) {
      case (null) { Runtime.trap("Stripe needs to be first configured") };
      case (?value) { value };
    };
  };

  public query ({ caller }) func isStripeConfigured() : async Bool {
    // Public query - anyone can check if Stripe is configured
    platformStripeConfig != null;
  };

  public shared ({ caller }) func setStripeConfiguration(config : Stripe.StripeConfiguration) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #admin))) {
      Runtime.trap("Unauthorized: Only admins can perform this action");
    };
    platformStripeConfig := ?config;
  };

  // Public function to get Stripe session status
  public shared ({ caller }) func getStripeSessionStatus(sessionId : Text) : async Stripe.StripeSessionStatus {
    await Stripe.getSessionStatus(getStripeConfiguration(), sessionId, transform);
  };

  // Public function to create Stripe checkout session
  public shared ({ caller }) func createCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    await Stripe.createCheckoutSession(getStripeConfiguration(), caller, items, successUrl, cancelUrl, transform);
  };

  // Transform callback for HTTP outcalls (public for system use)
  public query ({ caller }) func transform(input : OutCall.TransformationInput) : async OutCall.TransformationOutput {
    OutCall.transform(input);
  };

  // Add support for guests to make donations
  public shared ({ caller }) func createGuestCheckoutSession(items : [Stripe.ShoppingItem], successUrl : Text, cancelUrl : Text) : async Text {
    await Stripe.createCheckoutSession(getStripeConfiguration(), Blob.fromArray([0x0]).fromBlob(), items, successUrl, cancelUrl, transform);
  };
};
