import AccessControl "mo:caffeineai-authorization/access-control";
import MixinAuthorization "mo:caffeineai-authorization/MixinAuthorization";
import Expose "mo:caffeineai-oql/Expose";
import Entity "mo:caffeineai-oql/Entity";
import MapEntity "mo:caffeineai-oql/MapEntity";
import NatValue "mo:caffeineai-oql/NatValue";
import IntValue "mo:caffeineai-oql/IntValue";
import BoolValue "mo:caffeineai-oql/BoolValue";
import PrincipalValue "mo:caffeineai-oql/PrincipalValue";
import Map "mo:core/Map";
import Nat "mo:core/Nat";
import Principal "mo:core/Principal";
import Common "types/common";
import ResultsTypes "types/results";
import ContentApi "mixins/content-api";
import ResultsApi "mixins/results-api";
import ApiDocMixin "mixins/api-doc";
import CheatsheetApi "mixins/cheatsheet-api";

actor {
  let accessControlState : AccessControl.AccessControlState;
  let results : Map.Map<Common.ResultId, ResultsTypes.SavedResult>;
  let resultCounter : ResultsTypes.ResultCounter;

  transient let sampleOwner = Principal.fromText("aaaaa-aa");

  include MixinAuthorization(accessControlState, null);
  include ContentApi();
  include ResultsApi(results, resultCounter);
  include ApiDocMixin();
  include CheatsheetApi();

  include Expose({
    entities = [
      results.toEntityManual("tryoutResult", "TryoutResult", "id")
        .sample({
          id = 0;
          owner = sampleOwner;
          createdAt = 0;
          twkScore = 0;
          tiuScore = 0;
          tkpScore = 0;
          total = 0;
          twkPassed = false;
          tiuPassed = false;
          tkpPassed = false;
          passed = false;
          review = [];
        })
        .payload("id", func r = r.id)
        .payload("owner", func r = r.owner)
        .payload("createdAt", func r = r.createdAt)
        .payload("twkScore", func r = r.twkScore)
        .payload("tiuScore", func r = r.tiuScore)
        .payload("tkpScore", func r = r.tkpScore)
        .payload("total", func r = r.total)
        .payload("twkPassed", func r = r.twkPassed)
        .payload("tiuPassed", func r = r.tiuPassed)
        .payload("tkpPassed", func r = r.tkpPassed)
        .payload("passed", func r = r.passed)
        .payload("questionCount", func r = r.review.size())
        .ownedBy("owner")
        .controllerOrScoped()
        .build(),
    ];
  });
};
