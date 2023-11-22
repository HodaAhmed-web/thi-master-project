<template>
  <div class="loading-container">
    <div class="content d-flex ">
      <div class="spinner-border" role="status">
        <span class="sr-only">Loading...</span>
      </div>
      <div class="loader-content d-flex flex-column justify-content-center">
        <p>{{ loaderTitle }}</p>
        <span v-if="loaderBody" class="count">as{{ loaderBody }}</span>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  title: "Timesheet",
  props: {
    loaderTitle: {
      type: String,
      default: "Loading data",
    },
    loaderBody: {
      type: String,
      default: "",
    },
  },
  data() {
    return {};
  },
};
</script>

<style lang="scss" scoped>
.loading-container {
  position: absolute;
  width: 100vw;
  height: 100%;
  left: 0px;
  top: 0px;
  z-index: 9999;
  background: rgba($color: #000000, $alpha: 0.5);

  .spinner-border {
    color: #103f5e;
    border-width: 0.35em;
    width: 38px;
    height: 38px;
    // margin-top: 200px;
    // margin-bottom:200px;
    margin-right: 22px;
    margin-left: 31px;
    border-right-color: #d9d9d9;
  }
  .content {
    position: fixed;
    top: 40%;
    left: 40%;
    background-color: #ffffff;
    height: fit-content;
    width: fit-content;
    padding: 0;
    opacity: 1;
    // padding:30px;
    padding: 22.5px 32px 22.5px 5px;
    border-radius: 50px;
  }
  p {
    font-family: "Lato";
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 152%;
    color: #000000;
    padding: 0;
    margin: 0 !important;
  }
  span {
    font-weight: 600;
    color: #787878;
    font-size: 14px;
    line-height: 152%;
  }
}
</style>
<!-- <style lang="scss" scoped>
.loading-container {
  position: absolute;
  top: 40%;
  left: 45%;
  background-color: white;
  align-items: center;
  border-radius: 50px;
  min-width: 85px;
  min-height: 121px;
  z-index: 9999;

  h6 {
    font-family: "Lato";
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 152%;
    color: #000000;
    margin-bottom: 20px;
  }
  p {
    margin-top: 5px;
    font-weight: 700;
    font-size: 16px;
    color: #000000;
    margin-bottom: 6px;
    line-height: 152%;
  }
  span.count {
    font-weight: 600;
    color: #787878;
    font-size: 14px;
    line-height: 152%;
  }
  .submit-btn {
    margin-right: 0px;
  }
  .btn-text {
    font-family: "Lato";
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 19px;
    text-align: center;
    color: #ffffff;
  }
  p.reauthenticate {
    font-family: "Lato";
    font-style: normal;
    font-weight: 600;
    font-size: 14px;
    line-height: 152%;
    color: #787878;
    margin-bottom: 20px;
  }
}
.spinner-border {
  color: #103f5e;
  border-width: 0.35em;
  width: 38px;
  height: 38px;
  margin-right: 22px;
  margin-left: 31px;
  border-right-color: #d9d9d9;
}
.white-bg-sec {
  background-color: white;
  padding-left: 30px;
  padding-top: 32px;
}
</style> -->
