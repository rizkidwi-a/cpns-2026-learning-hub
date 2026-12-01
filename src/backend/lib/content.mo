import Common "../types/common";
import Types "../types/content";
import Seed "seed";

module {
  public func listTopics(subtest : ?Common.Subtest) : [Types.TopicSummary] {
    Seed.topics()
      .filter(func t = switch (subtest) { case null { true }; case (?s) { t.subtest == s } })
      .map(func t = { id = t.id; subtest = t.subtest; title = t.title; summary = t.summary });
  };

  public func getTopic(id : Common.TopicId) : ?Types.Topic {
    Seed.topics().find(func t = t.id == id);
  };

  public func practiceQuestions(subtest : Common.Subtest) : [Types.Question] {
    Seed.questions().filter(func q = q.subtest == subtest);
  };

  // 110 questions: 30 TWK, 35 TIU, 45 TKP in that order
  public func tryoutPackage() : [Types.TryoutQuestion] {
    let twk = practiceQuestions(#twk).sliceToArray(0, 30);
    let tiu = practiceQuestions(#tiu).sliceToArray(0, 35);
    let tkp = practiceQuestions(#tkp).sliceToArray(0, 45);
    twk.concat(tiu).concat(tkp).map(
      func q = {
        id = q.id;
        subtest = q.subtest;
        text = q.text;
        options = q.options.map(func o = { key = o.key; text = o.text });
      }
    );
  };

  public func findQuestion(id : Common.QuestionId) : ?Types.Question {
    Seed.questions().find(func q = q.id == id);
  };
};
