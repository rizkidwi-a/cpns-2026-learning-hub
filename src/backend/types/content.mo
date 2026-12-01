import Common "common";

module {
  public type Subtest = Common.Subtest;
  public type OptionKey = Common.OptionKey;
  public type QuestionOption = Common.QuestionOption;

  public type Topic = {
    id : Common.TopicId;
    subtest : Subtest;
    title : Text;
    summary : Text;
    body : Text;
    tips : [Text];
  };

  public type TopicSummary = {
    id : Common.TopicId;
    subtest : Subtest;
    title : Text;
    summary : Text;
  };

  // Full question with key/weights/explanation (practice mode + scoring)
  public type Question = {
    id : Common.QuestionId;
    subtest : Subtest;
    text : Text;
    options : [QuestionOption]; // five options A-E; weight set for TKP
    correctOption : ?OptionKey; // set for TWK/TIU, null for TKP
    explanation : Text;
  };

  public type TryoutOption = {
    key : OptionKey;
    text : Text;
  };

  // Tryout question without keys, weights or explanation
  public type TryoutQuestion = {
    id : Common.QuestionId;
    subtest : Subtest;
    text : Text;
    options : [TryoutOption];
  };
};
