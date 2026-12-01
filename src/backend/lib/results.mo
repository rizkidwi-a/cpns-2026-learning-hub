import Map "mo:core/Map";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import Common "../types/common";
import Types "../types/results";
import ContentLib "content";

module {
  let twkPassingGrade : Nat = 65;
  let tiuPassingGrade : Nat = 80;
  let tkpPassingGrade : Nat = 166;

  // Scores every question of the tryout package; questions without an answer count as empty.
  public func score(answers : [Types.Answer]) : Types.ScoreResult {
    var twk = 0;
    var tiu = 0;
    var tkp = 0;
    let review = ContentLib.tryoutPackage().filterMap(
      func(tq) {
        switch (ContentLib.findQuestion(tq.id)) {
          case null { null };
          case (?q) {
            let chosen = switch (answers.find(func a = a.questionId == q.id)) {
              case (?a) { a.chosen };
              case null { null };
            };
            let points : Nat = switch (chosen) {
              case null { 0 };
              case (?key) {
                switch (q.subtest) {
                  case (#tkp) {
                    switch (q.options.find(func o = o.key == key)) {
                      case (?o) { o.weight ?? 0 };
                      case null { 0 };
                    };
                  };
                  case (_) { if (q.correctOption == ?key) 5 else 0 };
                };
              };
            };
            switch (q.subtest) {
              case (#twk) { twk += points };
              case (#tiu) { tiu += points };
              case (#tkp) { tkp += points };
            };
            ?{
              questionId = q.id;
              subtest = q.subtest;
              questionText = q.text;
              options = q.options;
              chosen;
              correctOption = q.correctOption;
              points;
              explanation = q.explanation;
            };
          };
        };
      }
    );
    let twkPassed = twk >= twkPassingGrade;
    let tiuPassed = tiu >= tiuPassingGrade;
    let tkpPassed = tkp >= tkpPassingGrade;
    {
      twkScore = twk;
      tiuScore = tiu;
      tkpScore = tkp;
      total = twk + tiu + tkp;
      twkPassed;
      tiuPassed;
      tkpPassed;
      passed = twkPassed and tiuPassed and tkpPassed;
      review;
    };
  };

  public func save(
    results : Map.Map<Common.ResultId, Types.SavedResult>,
    counter : Types.ResultCounter,
    owner : Principal,
    answers : [Types.Answer],
    now : Common.Timestamp,
  ) : Common.ResultId {
    let s = score(answers);
    let id = counter.nextResultId;
    counter.nextResultId += 1;
    results.add(
      id,
      {
        id;
        owner;
        createdAt = now;
        twkScore = s.twkScore;
        tiuScore = s.tiuScore;
        tkpScore = s.tkpScore;
        total = s.total;
        twkPassed = s.twkPassed;
        tiuPassed = s.tiuPassed;
        tkpPassed = s.tkpPassed;
        passed = s.passed;
        review = s.review;
      },
    );
    id;
  };

  // Newest first
  public func listForOwner(
    results : Map.Map<Common.ResultId, Types.SavedResult>,
    owner : Principal,
  ) : [Types.ResultSummary] {
    let own = results.values().filter(func r = r.owner == owner).toArray();
    let sorted = own.sort(
      func(a, b) {
        if (a.createdAt > b.createdAt) { #less } else if (a.createdAt < b.createdAt) {
          #greater;
        } else if (a.id > b.id) { #less } else if (a.id < b.id) { #greater } else {
          #equal;
        };
      }
    );
    sorted.map(
      func r = {
        id = r.id;
        createdAt = r.createdAt;
        twkScore = r.twkScore;
        tiuScore = r.tiuScore;
        tkpScore = r.tkpScore;
        total = r.total;
        twkPassed = r.twkPassed;
        tiuPassed = r.tiuPassed;
        tkpPassed = r.tkpPassed;
        passed = r.passed;
      }
    );
  };

  public func getForOwner(
    results : Map.Map<Common.ResultId, Types.SavedResult>,
    owner : Principal,
    id : Common.ResultId,
  ) : ?Types.ResultDetail {
    switch (results.get(id)) {
      case (?r) {
        if (r.owner != owner) return null;
        ?{
          id = r.id;
          createdAt = r.createdAt;
          twkScore = r.twkScore;
          tiuScore = r.tiuScore;
          tkpScore = r.tkpScore;
          total = r.total;
          twkPassed = r.twkPassed;
          tiuPassed = r.tiuPassed;
          tkpPassed = r.tkpPassed;
          passed = r.passed;
          review = r.review;
        };
      };
      case null { null };
    };
  };
};
