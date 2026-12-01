import Nat "mo:core/Nat";
import Types "../types/cheatsheet";
import TwkA "cheatsheet-twk-a";
import TwkB "cheatsheet-twk-b";
import Tiu "cheatsheet-tiu";
import Tkp "cheatsheet-tkp";

module {
  public func all() : [Types.Lembar] {
    TwkA.lembar()
      .concat(TwkB.lembar())
      .concat(Tiu.lembar())
      .concat(Tkp.lembar())
      .sort(func(a, b) = Nat.compare(a.number, b.number));
  };

  public func list(section : ?Types.CheatsheetSection) : [Types.LembarSummary] {
    all()
      .filter(func l = switch (section) { case null { true }; case (?s) { l.section == s } })
      .map(func l = { number = l.number; section = l.section; bab = l.bab; title = l.title });
  };

  public func get(number : Nat) : ?Types.Lembar {
    all().find(func l = l.number == number);
  };
};
