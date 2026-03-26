import Array "mo:core/Array";
import Map "mo:core/Map";
import Text "mo:core/Text";
import Order "mo:core/Order";
import Principal "mo:core/Principal";

actor {
  type Board = {
    #CBSE;
    #ICSE;
    #IB;
    #StateBoard;
  };

  type Plan = {
    #basic;
    #silver;
    #golden;
  };

  type Student = {
    name : Text;
    grade : Text;
    board : Board;
    plan : Plan;
    phone : Text;
    email : Text;
  };

  module Student {
    public func compare(s1 : Student, s2 : Student) : Order.Order {
      Text.compare(s1.name, s2.name);
    };
  };

  let registrations = Map.empty<Principal, Student>();

  public shared ({ caller }) func submitRegistration(student : Student) : async () {
    registrations.add(caller, student);
  };

  public query ({ caller }) func getAllRegistrations() : async [Student] {
    registrations.values().toArray().sort();
  };
};
