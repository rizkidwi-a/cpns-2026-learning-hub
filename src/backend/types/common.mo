module {
  public type Timestamp = Int;
  public type TopicId = Nat;
  public type QuestionId = Nat;
  public type ResultId = Nat;

  // SKD subtests: Tes Wawasan Kebangsaan, Tes Intelegensia Umum, Tes Karakteristik Pribadi
  public type Subtest = { #twk; #tiu; #tkp };

  public type OptionKey = { #a; #b; #c; #d; #e };

  public type QuestionOption = {
    key : OptionKey;
    text : Text;
    // TKP only: weight 1-5; null for TWK/TIU
    weight : ?Nat;
  };
};
