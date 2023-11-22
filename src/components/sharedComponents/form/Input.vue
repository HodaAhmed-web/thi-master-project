<template>
  <div :class="'container-' + uniqueKey">
    <md-field
      :md-counter="false"
      :md-inline="(!label && !label.length) || (!value)"
      :md-toggle-password="passwordIcon"
      :md-clearable="clearable"
      :class="{ 'md-invalid': invalid }"
    >
      <label v-if="!placeholder || value">{{ label }}</label>

      <md-input
        :class="{ 'cursor-stop': maxlength && value && value.length >= maxlength }"
        :placeholder="placeholder"
        :type="type"
        :value="value"
        @input="handleEmit"
        :required="required"
        :disabled="disabled"
        :maxlength="maxlength"
        :readonly="readOnly"
      />

      <b-spinner
        v-if="isLoading"
        variant="secondary"
        role="status"
        size="sm"
        class="wizard-spinner"
      />

      <span class="md-error vp-pl-2 ">{{ errMsg }}</span>
    </md-field>
  </div>
</template>

<script>
import "vue-material/dist/theme/default.css";
import { randomStringMixin } from "@/utils/mixins/generateRandomStringMixin";
export default {
  data() {
    return {
      uniqueKey: this.randomString(10),
      container: null,
    };
  },
  mixins: [randomStringMixin],
  props: {
    value: {
      type: String,
      default: "",
    },
    type: {
      type: String,
      default: "text",
    },
    required: {
      type: Boolean,
      default: false,
    },
    passwordIcon: {
      type: Boolean,
      default: true,
    },
    clearable: {
      type: Boolean,
      default: false,
    },
    invalid: {
      type: Boolean,
      default: false,
    },
    errMsg: {
      type: String,
      default: "",
    },
    maxlength: {
      type: String,
      default: "",
    },
    /* ------ Placeholder props ------ */
    placeholder: {
      type: String,
      default: "",
    },
    isLoading: {
      type: Boolean,
      default: false,
    },
    // placeholderFontSize: {
    //   type: String,
    //   default: "16px",
    // },
    // placeholderFoneWeight: {
    //   type: String,
    //   default: "400",
    // },
    // placeholderFontColor: {
    //   type: String,
    //   default: "#606060de",
    // },

    /* ------ Container props ------ */
    width: {
      type: String,
      default: "422",
    },
    height: {
      type: String,
      default: "40px",
    },
    backgroundColor: {
      type: String,
      default: "#f2f2f2",
    },

    /* ------ Input props ------ */
    fontSize: {
      type: String,
      default: "16px",
    },
    fontWeight: {
      type: String,
      default: "700",
    },
    fontColor: {
      type: String,
      default: "#000000de",
    },

    /* ------ Label props ------ */
    label: {
      type: String,
      default: "",
    },
    labelFontSize: {
      type: String,
      default: "12px",
    },
    labelFontWeight: {
      type: String,
      default: "700",
    },
    labelColor: {
      type: String,
      default: "",
    },
    disabled: {
      type: Boolean,
      default: false,
    },
    readOnly: {
      type: Boolean,
      default: false,
    },
  },
  mounted() {
    //Selectors
    this.container = document.querySelector(
      `.container-${this.uniqueKey} .md-theme-default`
    );
    const label = document.querySelector(`.container-${this.uniqueKey} label`);
    const input = document.querySelector(
      `.container-${this.uniqueKey} .md-input`
    );

    //Container styles
    if (this.container) {
      this.container.style.width = this.width + "px";
      this.container.style.backgroundColor = this.backgroundColor;
    }

    //Label styles
    if (label) {
      label.style.fontSize = this.labelFontSize;
      label.style.color = this.labelColor;
      label.style.fontWeight = this.labelFontWeight;
    }

    //Input styles
    if (input) {
      input.style.height = this.height;
      input.style.fontSize = this.fontSize;
      input.style.fontWeight = this.fontWeight;
      input.style.fontWeight = this.fontColor;
    }

    this.setBackgroundOnDisabled();
  },
  methods: {
    handleEmit(value) {
      this.$emit("input", value);
    },
    setBackgroundOnDisabled() {
      this.container = document.querySelector(
        `.container-${this.uniqueKey} .md-theme-default`
      );
      const input = document.querySelector(
        `.container-${this.uniqueKey} .md-input`
      );

      const label = document.querySelector(
        `.container-${this.uniqueKey} label`
      );

      if (this.disabled) {
        // this.container.style.setProperty(
        //   "background-color",
        //   `#f2f2f280`,
        //   "important"
        // );
        input?.style.setProperty("opacity", "0.4", "important");
        label?.style.setProperty("opacity", "0.4", "important");
      } else {
        // this.container.style.setProperty(
        //   "background",
        //   this.backgroundColor,
        //   "important"
        // );
        input?.style.setProperty("opacity", "1", "important");
        label?.style.setProperty("opacity", "1", "important");
      }
    },
    setWidth() {
      this.container = document.querySelector(
        `.container-${this.uniqueKey} .md-theme-default`
      );
      this.container.style.width = this.width + "px";
    },
  },
  watch: {
    disabled() {
      this.setBackgroundOnDisabled();
    },
    width() {
      this.setWidth();
    },
  },
};
</script>

<style lang="scss" scoped>
/* Firefox */
input[type="number"] {
  -moz-appearance: textfield;
}
input::-webkit-outer-spin-button,
input::-webkit-inner-spin-button {
  -webkit-appearance: none;
  margin: 0;
}
div[class*="container-"] {
  height: 56px;
  max-height: 56px;
  .md-field.md-required label:after {
    top: 7px;
  }
  .invalid-input {
    color: #f46a6a;
  }

  .md-error {
    font-family: Lato;
    font-size: 14px;
    font-weight: 600;
    line-height: 19px;
    letter-spacing: 0.25px;
    text-align: left;
    color: #f46a6a !important;
    padding-top: 5px !important;
    margin-left: 16px;
  }
  .md-field.md-theme-default {
    border-radius: 4px;
    label {
      top: 18px;
      font-weight: 400 !important;
      font-size: 16px !important;
      color: #8C8C8C;
    }
    // &::placeholder{
    //   color: red!important;
    // }
    label,
    .md-input {
      padding-left: 12px !important;
      margin-left: 5px !important;
    }
  }
  .md-field.md-theme-default.md-focused,
  .md-field.md-theme-default.md-has-value {
    label {
      font-weight: 700 !important;
      font-size: 12px !important;
      top: 0 !important;
      color: #103f5e;
      padding-top: 8px;
    }
    .md-input {
      color: #0000 !important;
      opacity: 0.8 !important;
    }
  }

  // .md-focused,
  // .md-has-value {
  //   label {
  //     top: 0 !important;
  //     color: #103f5e;
  //     padding-top: 8px;
  //   }
  //   .md-input {
  //     color: #0000 !important;
  //     opacity: 0.8 !important;
  //   }
  // }
  // .md-field.md-theme-default.md-inline.md-focused.md-has-placeholder{
  //   .md-input{
  //   display: none;
  // }
  // }

  .md-inline {
    .md-input {
      padding-bottom: 0.625rem;
    }
  }
  .cursor-stop {
    cursor: not-allowed;
  }

  .md-has-password{
    padding-right: 45px !important;
  }
}
</style>

<style lang="scss">
div[class*="container-"] {
  caret-color: #000 !important;
  // .md-field.md-theme-default label{
  //   color: red!important;
  // }
  .md-field {
    margin: unset;
  }
  .md-button.md-icon-button {
    margin-right: 5px;
  }
  input.mx-input::placeholder {
    font-family: Lato;
    font-size: 16px;
    // color: red!important;
    font-weight: 700;
    line-height: 17px;
    letter-spacing: 0.25px;
    text-align: left;
  }
  input.mx-input {
    font-family: Lato;
    font-size: 16px !important;
    font-weight: 700 !important;
    line-height: 17px !important;
    letter-spacing: 0.25px;
    text-align: left;
  }
  .md-field.md-theme-default:after,
  .md-field.md-theme-default:before {
    display: none;
  }
  ::placeholder {
    font-weight: 400;
  }
  .md-invalid {
    border: 1.5px solid #f46a6a;
    max-height: 56px;
  }
  .md-focused.md-has-placeholder {
    ::placeholder {
      // visibility: hidden !important;
    }
  }
  :read-only {
    cursor: default;
  }
}
.wizard-spinner {
  position: absolute;
  top: 26%;
  right: 2%;
  z-index: 1;
}
</style>
