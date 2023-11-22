<template>
  <div class="wrapper">
    <p class="title">
      {{ getModalInfo.is_active == 0 ? "Activate User" : "Archive User" }}
    </p>
    <div class="content">
      <p class="confirmation-title" v-if="getModalInfo.is_active == 0">
        Are you sure you want to <b>Activate</b> {{ getModalInfo.fullName }} ?
      </p>
      <div class="deactive-wrapper" v-else>
        <p class="confirmation-title deactive">
          Are you sure you want to <b>"Archive"</b> {{ getModalInfo.fullName }}  ?
        </p>
        <p class="info">
          By archiving this user, he will no longer be able to check 
          in at any of your sites nor access the company </p>
          <p class="info"> dashboard (if he is permitted to do so).
        </p>
        <b-spinner v-if="isLoading" variant="secondary" role="status" size="sm" class="wizard-spinner"/>
        <br v-if="siteName && areaName"/>
        <p v-if="siteName && areaName" class="info archive-hint-message">This user is signed into "{{ siteName }} - {{ areaName }}", he will be auto signed out.</p>

      </div>
    </div>
    <!-- action btns  -->
    <hr class="h-line" />
    <div class="action-btns" :class="getModalInfo.is_active == 1 && 'reverse'">
      <button class="submit-btn btn" :class="getModalInfo.is_active == 0 ? 'btn-primary' : 'btn-outline-danger'"
      size="md" @click="onSubmit" :disabled="getLoading || isLoading" >
      <i v-if="getLoading" class="bx bx-loader bx-spin font-size-16 align-middle mr-2 rounded"></i>
      <span v-else>{{ getModalInfo.is_active == 0 ? "Activate" : "Archive" }}</span>
    </button>
    <button class="btn cancel-btn" :class="getModalInfo.is_active == 0 ? 'btn-outline-danger' : 'btn-primary'"
      @click="$bvModal.hide('userStatusToggle')">Cancel    
    </button>

    
      
    </div>
  </div>
</template>

<script>
import { mapActions, mapGetters } from "vuex";

export default {
  data() {
        return { 
          siteName : null,
          areaName : null,
          isLoading : true,
        };
    },
  watch: {
    getModalState(state) {
      state && this.$bvModal.hide("userStatusToggle");
    },
  },
  computed: {
    ...mapGetters("modal", ["getModalInfo"]),
    ...mapGetters("users", ["getLoading", "getModalState"]),
  },
  methods: {
    ...mapActions("users", ["resetLoading", "denyUser", "fetchLastVisitForUser"]),

    async onSubmit() {
      await this.denyUser([
        {
          user_id: this.getModalInfo.id,
          active: this.getModalInfo.is_active == 0 ? 1 : 0,
        },
      ]);
      this.$emit('changeUserStatusOrDeleted', this.getModalInfo.id);
    },
  },
  beforeMount() {
    console.log('this.getModalInfooooo', this.getModalInfo);
    this.fetchLastVisitForUser({
      params:{
        user_id : this.getModalInfo.id,
        entity_id : this.getModalInfo.current_entity.entity_id
      }
    }).then((data)=>{
      // console.log('data', data);
      this.isLoading = false;
      this.siteName = data && data.data  ? data.data.site_name : null ;
      this.areaName = data && data.data  ? data.data.area_name : null ;

    });
    this.resetLoading();

  },
};
</script>

<style lang="scss" scoped>
.confirmation-title {
  font-size: 20px;
  color: #787878;
  text-align: center;
  margin-bottom: 40px;
  font-weight: normal;
}
.deactive {
  margin-bottom: 12px;
}
.info {
  font-weight: normal;
  font-size: 17px;
  text-align: center;
  color: #939393;
}
// .deactive-wrapper {
//   margin-bottom: 37px;
// }
.reverse{
    flex-direction: row-reverse;
    .cancel-btn{
      margin-right: 30px !important;
    }
    .submit-btn{
      // margin-right: 30px;
    }
}
</style>
<style lang="scss">
div#userStatusToggle{
  div#userStatusToggle___BV_modal_content_{
    width: 580px;
    margin-top: 150px;
    border-radius: 26px;
    div#userStatusToggle___BV_modal_body_{
      p.confirmation-title.deactive{
        font-family: 'Lato';
        font-style: normal;
        font-weight: 400;
        font-size: 16px;
        line-height: 22px;
        /* identical to box height */

        text-align: center;

        color: #787878;
      }
      p.info{
        font-family: 'Lato';
        font-style: normal;
        font-weight: 400;
        font-size: 16px;
        line-height: 28px;
        /* or 178% */

        text-align: center;
        letter-spacing: 0.25px;

        /* #939393 */
        width: 407px;
        margin: auto;
        color: #939393;
      }
      .content{
        margin-bottom: 0px!important;
      }

      // .archive-hint-message{
      //   width: 413px !important;
      // }
      p.info.archive-hint-message {
        width: 417px !important;
      }
      .h-line{
        margin-bottom: 20px;
        margin-top: 40px;
        width: 488px;
      }
    }
  }
}
</style>