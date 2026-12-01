import Map "mo:core/Map";
import Principal "mo:core/Principal";
import Runtime "mo:core/Runtime";
import Time "mo:core/Time";
import Common "../types/common";
import Types "../types/results";
import ResultsLib "../lib/results";

mixin (
  results : Map.Map<Common.ResultId, Types.SavedResult>,
  resultCounter : Types.ResultCounter,
) {
  // Anyone (including anonymous) may score without saving
  public query func scoreTryout(answers : [Types.Answer]) : async Types.ScoreResult {
    ResultsLib.score(answers);
  };

  // Signed-in only: scores on backend, saves with timestamp, returns result id
  public shared ({ caller }) func submitTryout(answers : [Types.Answer]) : async Common.ResultId {
    if (caller.isAnonymous()) {
      Runtime.trap("Silakan masuk terlebih dahulu untuk menyimpan hasil tryout");
    };
    ResultsLib.save(results, resultCounter, caller, answers, Time.now());
  };

  // Caller's own results, newest first
  public query ({ caller }) func listMyResults() : async [Types.ResultSummary] {
    if (caller.isAnonymous()) return [];
    ResultsLib.listForOwner(results, caller);
  };

  // One of caller's own results with review
  public query ({ caller }) func getMyResult(id : Common.ResultId) : async ?Types.ResultDetail {
    if (caller.isAnonymous()) return null;
    ResultsLib.getForOwner(results, caller, id);
  };
};
