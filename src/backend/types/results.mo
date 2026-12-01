import Common "common";

module {
  public type Answer = {
    questionId : Common.QuestionId;
    chosen : ?Common.OptionKey;
  };

  public type ReviewItem = {
    questionId : Common.QuestionId;
    subtest : Common.Subtest;
    questionText : Text;
    options : [Common.QuestionOption]; // includes TKP weights
    chosen : ?Common.OptionKey;
    correctOption : ?Common.OptionKey; // TWK/TIU key; null for TKP
    points : Nat;
    explanation : Text;
  };

  public type ScoreResult = {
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

  // Stored record
  public type SavedResult = {
    id : Common.ResultId;
    owner : Principal;
    createdAt : Common.Timestamp;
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

  public type ResultSummary = {
    id : Common.ResultId;
    createdAt : Common.Timestamp;
    twkScore : Nat;
    tiuScore : Nat;
    tkpScore : Nat;
    total : Nat;
    twkPassed : Bool;
    tiuPassed : Bool;
    tkpPassed : Bool;
    passed : Bool;
  };

  public type ResultDetail = {
    id : Common.ResultId;
    createdAt : Common.Timestamp;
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

  public type ResultCounter = { var nextResultId : Nat };
};
