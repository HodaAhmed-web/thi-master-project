<template>
  <div class="d-flex align-items-center">
    <button
      v-if="data && data != '-' && (data.length > 0 || data == 'expected')"
      v-b-modal="'dashboardCompliances'"
      @click="setActionData()"
      class="d-flex align-items-center btn-primary type-text"
    >
      <span class="comp-details">Details</span>
    </button>
    <span v-else>-</span>
  </div>
</template>

<script>
import { mapActions } from "vuex";
// import moment from "moment";

export default {
  props: ["data", "user_id", "visit_id", "entity_id", "scan", "scan_id"],
  methods: {
    ...mapActions("modal", ["setData"]),
    ...mapActions("compliance", ["fetchComplianceUserDetails"]),
    setActionData() {
      console.log("CompliancesCell", this.data, this.scan);
      this.setData(this.data);
      // let dateAfter;
      // let dateBefore;
      // let showDetailsScans;
      // const scan = this.scan.scan
      //   ? this.scan.scan.find((item) => item.id == this.scan_id)
      //   : this.scan;
      
      // if (this.scan.scan) {
      //   showDetailsScans = this.scan.scan.filter(
      //     (item) =>
      //       item.haveDetails &&
      //       item.scan_data_type.id != 8 &&
      //       item.scan_data_type.id != 4 &&
      //       item.scan_data_type.id != 13 && // comp filled in
      //       item.scan_data_type.id != 10 && // visit updated
      //       item.scan_data_type.id != 11
      //   );
      // }

      let obj = {
        user_id: this.user_id,
        // visit_id: this.visit_id,
        entity_id: this.entity_id,
        scan_id: this.scan_id,
        // date_before: scan.scan_time,
        // date_after: dateAfter,
      };
      // if (
      //   !this.scan.scan ||
      //   (showDetailsScans && showDetailsScans.length > 1)
      // ) {
      //   obj.scan_id = this.scan_id;
      //   obj.date_before = scan.scan_time;
      // }
      this.fetchComplianceUserDetails(obj);
    },
  },
};
</script>

<style lang="scss" scoped>
.type-text {
  justify-content: center;
  width: 70px;
  height: 25px;
  font-family: "Lato";
  font-style: normal;
  font-weight: 400;
  font-size: 16px;
  line-height: 19px;
  text-align: center;
  color: #ffffff;
  border: none;
  border-radius: 12.5px;
}
.details-icon {
  font-size: 1.1rem;
  cursor: pointer;
  outline: none;
}
</style>
