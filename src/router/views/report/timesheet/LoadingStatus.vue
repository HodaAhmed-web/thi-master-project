<template>
  <Layout>
    <div class="d-flex loading-container">
      <div class="spinner-border" role="status">
        <span class="sr-only">Loading...</span>
      </div>
      <div class="loader-content">
        <p>Generating your timesheet</p>
        <span class="count">You will receive an email once ready</span>
      </div>
    </div>
  </Layout>
</template>

<script>
import Layout from "../../../layouts/main";

export default {
  title: "Timesheet",
  components: {
    Layout,
  },
  data() {
    return {};
  },
};
</script>
<style lang="scss" scoped>
.loading-container {
  position: absolute;
  top: 300px;
  left: 50%;
  background-color: white;
  align-items: center;
  border-radius: 50px;
  min-width: 350px;
  min-height: 121px;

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

</style>
