<template>
  <div>
    <h3 class="signIn-out-header">Sign in / Sign out</h3>

    <h3 class="signIn-out-status">
      <b>
        <template
          v-if="err_type == 'expected' || err_type == 'expected_not_today'"
        >
          You don’t have access to those users
        </template>

        <template v-else-if="err_type == 'attendance_mode'">
          You don’t have access to the applied attendance mode
        </template>

        <template v-else-if="err_type == 'host'">
          No hosts are available to select.
        </template>

      </b>
    </h3>

    <p class="all-paragraphs">
      <template v-if="err_type == 'expected'">
        All selected users have "Expected" visits today on “{{ site_name }}”
        site with user types that you can’t access and you will not be able to
        apply the action to them.
      </template>

      <template v-else-if="err_type == 'expected_not_today'">
        All selected users have user types that you can’t access and you will
        not be able to apply the action to them.
      </template>

      <template v-else-if="err_type == 'attendance_mode'">
        All selected users have attendance mode in their flow that you can’t
        access and you will not be able to apply the action to them.
      </template>

      <template v-else-if="err_type == 'host'">
        There are no hosts to select for all selected users and you will not be able to apply the action to them.
      </template>
    </p>

    <hr />

    <div class="btn-container">
      <button class="confirmation-btn" @click="onSubmit">Okay</button>
    </div>
  </div>
</template>

<script>
import { mapGetters } from "vuex";

export default {
  data() {
    return {
      site_name: "",
      err_type: "",
    };
  },
  methods: {
    onSubmit() {
      this.$bvModal.hide("unpermittedAllUsers");
      this.$bvModal.hide("signinMassaction");
    },
  },
  computed: {
    ...mapGetters("modal", ["getModalInfo"]),
  },
  mounted() {
    const { site_name, err_type } = this.getModalInfo;
    this.site_name = site_name;
    this.err_type = err_type;
  },
};
</script>
<style lang="scss">
div#unpermittedAllUsers___BV_modal_content_ {
  width: 579px !important;
  margin-top: 150px;
  h3.signIn-out-header {
    color: #000;
    font-family: Lato;
    font-size: 17px;
    font-style: normal;
    font-weight: 700;
    line-height: normal;
    margin-bottom: 40px;
  }
  h3.signIn-out-status {
    color: #787878;
    text-align: center;
    font-family: Lato;
    font-size: 16px;
    font-style: normal;
    font-weight: 700;
    line-height: 155%;
    margin-bottom: 16px;
  }
  p.all-paragraphs {
    color: var(--939393, #939393);
    text-align: center;
    font-family: Lato;
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 28.5px;
    letter-spacing: 0.25px;
    margin-bottom: 0px !important;
  }
  hr {
    margin-top: 40px !important;
    margin-bottom: 20px !important;
    border: 0;
    border-top: 1px solid #707070;
    opacity: 0.15;
  }
  .btn-container {
    display: flex;
    justify-content: center;
    button.confirmation-btn {
      width: 112px;
      height: 33px;
      border-radius: 16.5px;
      background: #103f5e;
      border: none;
      color: #fff;
      text-align: center;
      font-family: Lato;
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      line-height: normal;
      display: flex;
      align-items: center;
      justify-content: center;
    }
  }
}
</style>
