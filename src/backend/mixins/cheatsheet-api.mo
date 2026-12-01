import Types "../types/cheatsheet";
import CheatsheetLib "../lib/cheatsheet";

mixin () {
  public query func listLembar(section : ?Types.CheatsheetSection) : async [Types.LembarSummary] {
    CheatsheetLib.list(section);
  };

  public query func getLembar(number : Nat) : async ?Types.Lembar {
    CheatsheetLib.get(number);
  };
};
