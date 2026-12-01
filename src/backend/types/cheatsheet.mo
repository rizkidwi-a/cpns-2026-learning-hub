module {
  // Cheatsheet SKD CPNS 2026 - Format Cornell
  public type CheatsheetSection = { #twk; #tiu; #tkp; #kompilasi };

  // Cornell cue column: question/keyword with its answer
  public type Cue = { question : Text; answer : Text };

  public type NoteTable = { headers : [Text]; rows : [[Text]] };

  public type NoteBlock = {
    #paragraph : Text;
    #bullets : [Text];
    #table : NoteTable;
  };

  public type NoteSection = { heading : Text; blocks : [NoteBlock] };

  public type Lembar = {
    number : Nat;
    section : CheatsheetSection;
    bab : ?Text;
    title : Text;
    cues : [Cue];
    notes : [NoteSection];
    summary : Text;
  };

  public type LembarSummary = {
    number : Nat;
    section : CheatsheetSection;
    bab : ?Text;
    title : Text;
  };
};
