import Common "../types/common";
import Types "../types/content";
import ContentLib "../lib/content";

mixin () {
  public query func listTopics(subtest : ?Common.Subtest) : async [Types.TopicSummary] {
    ContentLib.listTopics(subtest);
  };

  public query func getTopic(id : Common.TopicId) : async ?Types.Topic {
    ContentLib.getTopic(id);
  };

  public query func getPracticeQuestions(subtest : Common.Subtest) : async [Types.Question] {
    ContentLib.practiceQuestions(subtest);
  };

  public query func getTryoutPackage() : async [Types.TryoutQuestion] {
    ContentLib.tryoutPackage();
  };
};
