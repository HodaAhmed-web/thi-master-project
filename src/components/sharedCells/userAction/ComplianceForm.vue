<template>
  <div v-if="compliance" class="row" id="complienceForm">
    <div class="col-12" style="margin-left: 11px">
      <div class="form-group mb-3">
        <p class="mt-2 compliance-text-header">
          {{
            element.answer[0].type == "agreement"
              ? `${element.name}`
              : `${element.name}`
          }}
        </p>
        <span class="info"
          >Please ensure the user reads the following and understands fully
          before confirming below</span
        >
      </div>

      <div class="user-infocontainer">
        <p class="user-info" v-if="element.pivot && element.pivot.updated_at">
          {{ getDate(element.pivot.updated_at) }}<b> . </b> By
          {{
            element.pivot.metadata[0]
              ? element.pivot.metadata[0].actionBy
              : element.pivot.notes
              ? JSON.parse(element.pivot.notes).actionBy
              : "User"
          }}<strong class="strong-txt">
            ({{
              element.pivot.full_name_action_by
                ? element.pivot.full_name_action_by
                : element.pivot.notes
                ? JSON.parse(element.pivot.notes).fullName
                : "-"
            }})</strong
          >
        </p>
      </div>

      <div
        class="form-group question-wrapper"
        v-for="(question, i) in compliance.answer"
        :key="i"
      >
        <!-- Question -->
        <p id="question-group" class="second-info">
          {{ i + 1 }}-
          <template v-if="!readMore[question.body]">
            {{ question.body.substring(0, 150) }}
          </template>

          <template v-if="readMore[question.body]">
            {{ question.body }}
          </template>

          <a
            class="read_more"
            v-if="!readMore[question.body] && question.body.length >= 200"
            @click="showMore(question.body)"
            >Read More</a
          >
          <a
            class="read_more"
            v-if="readMore[question.body]"
            @click="showLess(question.body)"
            >Read Less</a
          >
        </p>

        <b-form-radio-group
          v-model="question.pivot.answer.text"
          stacked
          @change="checkAnswerValidation()"
        >
          <b-form-radio
            class="first-radiocheck mb-3"
            :value="question.answers[0].text"
          >
            {{ question.answers[0].text }}
          </b-form-radio>

          <b-form-radio
            class="first-radiocheck"
            :value="question.answers[1].text"
          >
            {{ question.answers[1].text }}
          </b-form-radio>
        </b-form-radio-group>
        <hr class="question-divider" />
      </div>
    </div>
  </div>
</template>

<script>
import moment from "moment";

export default {
  props: ["element", "index"],
  data() {
    return {
      compliance: null,
      answer: {},
      readMore: {},
    };
  },
  methods: {
    getDate(date) {
      return moment
        .utc(date)
        .tz(moment.tz.guess())
        .format("DD/MM/YYYY - h:mm A");
    },
    checkAnswerValidation() {
      let validAnswers = 0;
      let totalAnswersCount = 0;
      // console.log("watch element", this.answer, this.compliance?);
      this.compliance?.answer.map((question, index) => {
        question.answers.map((answer) => {
          if (
            question.pivot &&
            answer.desired &&
            answer.text == question.pivot.answer.text
          ) {
            // console.log("valid");
            validAnswers++;
            totalAnswersCount++;
            Object.assign(this.compliance?.answer[index], {
              yesAnswer: true,
              noAnswer: false,
              isDesired: answer.desired
            });
          } else if (
            question.pivot &&
            !answer.desired &&
            answer.text == question.pivot.answer.text
          ) {
            totalAnswersCount++;
            // console.log("invalid");
            Object.assign(this.compliance?.answer[index], {
              noAnswer: true,
              yesAnswer: false,
              isDesired: answer.desired
            });
          }
        });
      });

      if (validAnswers == this.compliance?.answer.length) {
        this.$emit("isComplianceValid", {
          complianceIndex: this.index,
          valid: true,
          totalAnswersCount,
          complianceChecksCount: this.compliance?.answer.length,
          compliance: this.compliance,
        });
      } else {
        this.$emit("isComplianceValid", {
          complianceIndex: this.index,
          valid: false,
          totalAnswersCount,
          complianceChecksCount: this.compliance?.answer.length,
          compliance: this.compliance,
        });
      }
    },
    showMore(id) {
      this.$set(this.readMore, id, true);
    },
    showLess(id) {
      this.$set(this.readMore, id, false);
    },
  },
  beforeMount() {
    this.compliance = this.element;

    this.compliance?.answer.map((question) => {
      if (
        this.compliance?.pivot &&
        this.compliance?.pivot.metadata &&
        this.compliance?.pivot.metadata[0]
      ) {
        // move user answer to the question
        const userAnswer = this.compliance?.pivot.metadata.find(
          (metadata) => metadata.body == question.body
        );
        if (userAnswer) {
          question.pivot = userAnswer;
        } else {
          question.pivot = {
            answer: {
              text: "",
              yesAnswer: null,
              noAnswer: null,
              desired: null,
            },
          };
        }
      } else {
        question.pivot = {
          answer: {
            text: "",
            yesAnswer: null,
            noAnswer: null,
            desired: null,
          },
        };
      }
    });
    this.checkAnswerValidation();
  },
  destroyed() {
    this.compliance = [];
  },
  watch: {
    compliance: {
      handler() {
        this.checkAnswerValidation();
      },
      deep: true,
      immediate: true,
    },
  },
};
</script>
<style lang="scss" scoped>
.user-infocontainer {
  background: #f7f7f7;
  width: 411px;
  margin: 0px auto 26px auto;
  p.user-info {
    font-family: "Lato";
    font-style: normal;
    font-weight: 400;
    font-size: 14px;
    line-height: 17px;
    color: #939393;

    padding-top: 5px;
    padding-bottom: 5px;
    padding-left: 11px;
    margin: 0px !important;
  }
}
.compliance-text-header {
  font-weight: 700;
  font-size: 16px;
  line-height: 19.2px;
  color: #939393;
  margin-bottom: 17px;
}
.read_more {
  width: 69px;
  height: 17px;
  left: 721px;
  top: 503px;
  font-family: "Lato";
  font-style: normal;
  font-weight: 700;
  font-size: 14px;
  line-height: 23.5px;
  text-decoration-line: underline !important;
  color: #2680eb;
}
#complienceForm {
  .info {
    font-weight: 400 !important;
    font-size: 16px;
    line-height: 23.5px;
    color: #606060 !important;
    opacity: 0.8;
  }
  .bv-no-focus-ring {
    margin-bottom: 30px;
  }
  .second-info {
    font-family: "Lato";
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 20px;
    margin-bottom: 15px;
    /* identical to box height, or 106% */

    letter-spacing: 0.25px;

    color: rgba(96, 96, 96, 0.87);

    opacity: 0.8;
  }
  .quiz-container {
    margin-top: 24px;
    width: 100%;
    align-items: center;
    justify-content: space-between;
    .comp-checkbox {
      margin-right: 30px;
      @media only screen and (max-width: 500px) {
        margin-right: 15px;
      }
    }
    .comp-input-container {
      position: relative;
      width: 100%;
      label {
        top: -11px;
        left: 20px;
        position: absolute;
        background-color: #fff;
        padding: 0 10px;
        margin: 0;
        z-index: 10;
      }
      input {
        height: 45px;
        width: 100%;
        border-radius: 0 !important;
        border: 1px solid #dddbda;
      }
    }
    ::placeholder {
      font-size: 15px;
      font-weight: 500;
      color: rgb(116, 115, 115);
    }
    ::-moz-placeholder {
      font-size: 15px;
      font-weight: 500;
      color: rgb(116, 115, 115);
    }
  }
}
</style>
<style lang="scss"></style>
