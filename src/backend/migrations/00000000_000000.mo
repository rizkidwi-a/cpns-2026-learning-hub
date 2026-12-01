import AccessControl "mo:caffeineai-authorization/access-control";
import Map "mo:core/Map";

module {
  type Subtest = { #twk; #tiu; #tkp };
  type OptionKey = { #a; #b; #c; #d; #e };
  type QuestionOption = { key : OptionKey; text : Text; weight : ?Nat };

  type ReviewItem = {
    questionId : Nat;
    subtest : Subtest;
    questionText : Text;
    options : [QuestionOption];
    chosen : ?OptionKey;
    correctOption : ?OptionKey;
    points : Nat;
    explanation : Text;
  };

  type SavedResult = {
    id : Nat;
    owner : Principal;
    createdAt : Int;
    twkScore : Nat;
    tiuScore : Nat;
    tkpScore : Nat;
    total : Nat;
    twkPassed : Bool;
    tiuPassed : Bool;
    tkpPassed : Bool;
    passed : Bool;
    review : [ReviewItem];
  };

  public type OldActor = {};
  public type NewActor = {
    accessControlState : AccessControl.AccessControlState;
    results : Map.Map<Nat, SavedResult>;
    resultCounter : { var nextResultId : Nat };
  };

  public func migration(_ : OldActor) : NewActor {
    {
      accessControlState = AccessControl.initState();
      results = Map.empty();
      resultCounter = { var nextResultId = 1 };
    };
  };
};
