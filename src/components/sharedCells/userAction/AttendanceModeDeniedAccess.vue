<template>
  <div>
    <h3 class="signIn-out-header">Sign in / Sign out</h3>

    <h3 class="signIn-out-status">
      <b>
        You don’t have access to the applied attendance mode
      </b>
    </h3>

    <p class="all-paragraphs">
      This user has attendance mode in his flow that you can’t access and you
      will not be able to apply the action to him.
    </p>

    <hr />

    <div class="btn-container">
      <button
        class="confirmation-btn"
        @click="$bvModal.hide('attendanceModeDeniedAccess')"
      >
        Okay
      </button>
    </div>
  </div>
</template>

<script>
export default {};
</script>
<style lang="scss">
div#attendanceModeDeniedAccess___BV_modal_content_ {
  width: 579px !important;
  margin-top: 100px;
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
  p.error-paragraphs {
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
  p.apply-actions-paragraphs {
    color: var(--939393, #939393);
    text-align: center;
    font-family: Lato;
    font-size: 16px;
    font-style: normal;
    font-weight: 400;
    line-height: 28.5px;
    letter-spacing: 0.25px;
    margin-top: 8px;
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
      margin-right: 15px;
    }
    button.cancel-btn {
      width: 112px;
      height: 33px;
      border-radius: 16.5px;
      border: solid 1px #f46a6a;
      //border: none;
      background: #fff;
      color: #f46a6a;
      text-align: center;
      font-family: Lato;
      font-size: 16px;
      font-style: normal;
      font-weight: 400;
      line-height: normal;
      display: flex;
      align-items: center;
      justify-content: center;
      margin-left: 15px;
    }
  }
}
</style>
