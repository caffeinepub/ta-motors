import Text "mo:core/Text";
import Map "mo:core/Map";
import List "mo:core/List";
import Nat "mo:core/Nat";
import Order "mo:core/Order";
import Iter "mo:core/Iter";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import AccessControl "authorization/access-control";
import MixinAuthorization "authorization/MixinAuthorization";

actor {
  module CarListing {
    public func compare(a : CarListing, b : CarListing) : Order.Order {
      Nat.compare(a.price, b.price);
    };
  };

  type CarListing = {
    id : Nat;
    title : Text;
    brand : Text;
    model : Text;
    year : Nat;
    price : Nat;
    mileage : Nat;
    fuelType : Text;
    bodyType : Text;
    city : Text;
    description : Text;
    imageUrl : Text;
    available : Bool;
  };

  public type UserProfile = {
    name : Text;
  };

  let listings = Map.empty<Nat, CarListing>();
  let userProfiles = Map.empty<Principal, UserProfile>();
  var nextId = 1;

  let accessControlState = AccessControl.initState();
  include MixinAuthorization(accessControlState);

  // Seed initial data
  func seedData() {
    let cars = [
      (
        {
          id = 1;
          title = "Maruti Suzuki Swift Dzire VXI 2018";
          brand = "Maruti Suzuki";
          model = "Swift Dzire VXI";
          year = 2018;
          price = 450_000;
          mileage = 40_000;
          fuelType = "Petrol";
          bodyType = "Sedan";
          city = "Mumbai";
          description = "Well maintained Maruti Suzuki Swift Dzire VXI with low mileage. Single owner, excellent condition.";
          imageUrl = "https://example.com/swift_dzire_2018.jpg";
          available = true;
        }
      ),
      (
        {
          id = 2;
          title = "Tata Nexon XM 2020";
          brand = "Tata";
          model = "Nexon XM";
          year = 2020;
          price = 750_000;
          mileage = 25_000;
          fuelType = "Diesel";
          bodyType = "SUV";
          city = "Delhi";
          description = "Tata Nexon XM diesel variant with top features. Recently serviced, excellent mileage.";
          imageUrl = "https://example.com/tata_nexon_2020.jpg";
          available = true;
        }
      ),
      (
        {
          id = 3;
          title = "Mahindra XUV300 W6 2019";
          brand = "Mahindra";
          model = "XUV300 W6";
          year = 2019;
          price = 800_000;
          mileage = 35_000;
          fuelType = "Petrol";
          bodyType = "SUV";
          city = "Bangalore";
          description = "Mahindra XUV300 W6 well maintained SUV. Spacious interiors, powerful performance.";
          imageUrl = "https://example.com/mahindra_xuv300_2019.jpg";
          available = true;
        }
      ),
      (
        {
          id = 4;
          title = "Hyundai i20 Sportz 2017";
          brand = "Hyundai";
          model = "i20 Sportz";
          year = 2017;
          price = 525_000;
          mileage = 55_000;
          fuelType = "Petrol";
          bodyType = "Hatchback";
          city = "Chennai";
          description = "Hyundai i20 Sportz with premium features. Recently serviced, good condition.";
          imageUrl = "https://example.com/hyundai_i20_2017.jpg";
          available = true;
        }
      ),
      (
        {
          id = 5;
          title = "Honda City VX 2016";
          brand = "Honda";
          model = "City VX";
          year = 2016;
          price = 650_000;
          mileage = 70_000;
          fuelType = "Petrol";
          bodyType = "Sedan";
          city = "Pune";
          description = "Honda City VX top variant with sunroof. Well maintained, single owner.";
          imageUrl = "https://example.com/honda_city_2016.jpg";
          available = true;
        }
      ),
      (
        {
          id = 6;
          title = "Toyota Innova Crysta 2.4 GX 2019";
          brand = "Toyota";
          model = "Innova Crysta 2.4 GX";
          year = 2019;
          price = 1_450_000;
          mileage = 60_000;
          fuelType = "Diesel";
          bodyType = "MPV";
          city = "Hyderabad";
          description = "Toyota Innova Crysta 2.4 GX diesel. Spacious family car, excellent condition.";
          imageUrl = "https://example.com/toyota_innova_2019.jpg";
          available = true;
        }
      ),
    ];

    for (car in cars.values()) {
      listings.add(car.id, car);
    };
    nextId := 7;
  };

  seedData();

  // User Profile Functions
  public query ({ caller }) func getCallerUserProfile() : async ?UserProfile {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can access profiles");
    };
    userProfiles.get(caller);
  };

  public query ({ caller }) func getUserProfile(user : Principal) : async ?UserProfile {
    if (caller != user and not AccessControl.isAdmin(accessControlState, caller)) {
      Runtime.trap("Unauthorized: Can only view your own profile");
    };
    userProfiles.get(user);
  };

  public shared ({ caller }) func saveCallerUserProfile(profile : UserProfile) : async () {
    if (not (AccessControl.hasPermission(accessControlState, caller, #user))) {
      Runtime.trap("Unauthorized: Only users can save profiles");
    };
    userProfiles.add(caller, profile);
  };

  // Public query functions - no authorization needed
  public query ({ caller }) func getAllAvailableListings() : async [CarListing] {
    listings.values().toArray().filter(func(listing) { listing.available }).sort();
  };

  public query ({ caller }) func getListingById(id : Nat) : async ?CarListing {
    listings.get(id);
  };

  public query ({ caller }) func filterListingsByBrand(brand : Text) : async [CarListing] {
    listings.values().toArray().filter(func(listing) { Text.equal(listing.brand, brand) and listing.available }).sort();
  };

  public query ({ caller }) func filterListingsByFuelType(fuelType : Text) : async [CarListing] {
    listings.values().toArray().filter(func(listing) { Text.equal(listing.fuelType, fuelType) and listing.available }).sort();
  };

  public query ({ caller }) func filterListingsByBodyType(bodyType : Text) : async [CarListing] {
    listings.values().toArray().filter(func(listing) { Text.equal(listing.bodyType, bodyType) and listing.available }).sort();
  };

  public query ({ caller }) func filterListingsByCity(city : Text) : async [CarListing] {
    listings.values().toArray().filter(func(listing) { Text.equal(listing.city, city) and listing.available }).sort();
  };

  public query ({ caller }) func filterListingsByPriceRange(minPrice : Nat, maxPrice : Nat) : async [CarListing] {
    listings.values().toArray().filter(func(listing) { listing.price >= minPrice and listing.price <= maxPrice and listing.available }).sort();
  };

  public query ({ caller }) func filterListingsByYearRange(minYear : Nat, maxYear : Nat) : async [CarListing] {
    listings.values().toArray().filter(func(listing) { listing.year >= minYear and listing.year <= maxYear and listing.available }).sort();
  };

  // Admin-only functions
  public shared ({ caller }) func addCarListing(listing : CarListing) : async Nat {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can add car listings");
    };
    let newId = nextId;
    let newListing : CarListing = {
      listing with
      id = newId;
    };
    listings.add(newId, newListing);
    nextId += 1;
    newId;
  };

  public shared ({ caller }) func updateCarListing(id : Nat, listing : CarListing) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can update car listings");
    };
    if (not listings.containsKey(id)) { Runtime.trap("Listing not found") };
    listings.add(id, listing);
  };

  public shared ({ caller }) func deleteCarListing(id : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can delete car listings");
    };
    if (not listings.containsKey(id)) { Runtime.trap("Listing not found") };
    listings.remove(id);
  };

  public shared ({ caller }) func toggleAvailability(id : Nat) : async () {
    if (not (AccessControl.isAdmin(accessControlState, caller))) {
      Runtime.trap("Unauthorized: Only admins can toggle availability");
    };
    switch (listings.get(id)) {
      case (null) { Runtime.trap("Listing not found") };
      case (?listing) {
        let updatedListing : CarListing = {
          listing with
          available = not listing.available;
        };
        listings.add(id, updatedListing);
      };
    };
  };

  // Public helper functions - no authorization needed
  public query ({ caller }) func getAllBrands() : async [Text] {
    let brandList = List.empty<Text>();
    for (listing in listings.values()) {
      if (not brandList.toArray().any(func(brand) { Text.equal(brand, listing.brand) })) {
        brandList.add(listing.brand);
      };
    };
    brandList.toArray();
  };

  public query ({ caller }) func getAllFuelTypes() : async [Text] {
    let fuelTypeList = List.empty<Text>();
    for (listing in listings.values()) {
      if (not fuelTypeList.toArray().any(func(fuelType) { Text.equal(fuelType, listing.fuelType) })) {
        fuelTypeList.add(listing.fuelType);
      };
    };
    fuelTypeList.toArray();
  };

  public query ({ caller }) func getAllBodyTypes() : async [Text] {
    let bodyTypeList = List.empty<Text>();
    for (listing in listings.values()) {
      if (not bodyTypeList.toArray().any(func(bodyType) { Text.equal(bodyType, listing.bodyType) })) {
        bodyTypeList.add(listing.bodyType);
      };
    };
    bodyTypeList.toArray();
  };

  public query ({ caller }) func getAllCities() : async [Text] {
    let cityList = List.empty<Text>();
    for (listing in listings.values()) {
      if (not cityList.toArray().any(func(city) { Text.equal(city, listing.city) })) {
        cityList.add(listing.city);
      };
    };
    cityList.toArray();
  };
};
