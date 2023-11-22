<template>
  <div class="content-cont">
    <p class="header-title">Delete Announcement</p>
    <div class="hint-modal">Are you sure you want to "Delete" this announcement?</div>

    <!-- action btns  -->
    <hr class="h-line" />
    <div class="action-btns">
      <button @click="$bvModal.hide('deleteAnnouncementModal')" class="submit-action-btn btn btn-primary" size="lg">Cancel</button>
      <button :disabled="isSubmitted" @click="onSubmit()" class="btn cancel-btn" type="button">Delete</button>
    </div>
  </div>
</template>

<script>
  import { mapActions, mapGetters } from "vuex";
  export default {
    name: "deleteAnnouncementModal",
    data() {
      return {
        announcementId : null,
        isSubmitted : false,
      };
    },
    computed: {
      ...mapGetters("users", ["getModalState"]),
      ...mapGetters("modal", ["getModalInfo"]),
    },
    methods: {
      ...mapActions("announcements", ["deleteAnnouncement"]),
      onSubmit() {
        this.isSubmitted = true;
        this.deleteAnnouncement(this.announcementId).then(()=>{
          this.$emit('deleteAnnouncementEvent', this.announcementId);
          this.$bvModal.hide("deleteAnnouncementModal");
        });
      },
    },
    watch: {
      getModalState(state) {
        state && this.$bvModal.hide("deleteAnnouncementModal");
      },
    },
    beforeMount(){
      console.log('this.getModalInfo', this.getModalInfo);
      this.announcementId = this.getModalInfo;
    },
    destroyed(){
      this.isSubmitted = false;
      this.announcementId = null;
    }
  };
</script>

<style lang="scss">
  div#deleteAnnouncementModal {
      // background: #F3F3F3;
      padding-right:0px!important;
      border-radius: 26px;

      div#deleteAnnouncementModal___BV_modal_content_ {
          width:579px!important;
          
          top: 150px;
          // left: 30px;
          border-radius: 26px;

      }
      .modal-content .modal-body {
          //padding: 0px !important; 
          // border-radius: 26px;
          p.header-title {
              font-family: 'Lato';
              font-style: normal;
              font-weight: 700;
              font-size: 17px;
              line-height: 20px;
              margin-bottom:40px;
              color: #000000;
          }
          .hint-modal{
              font-family: 'Lato';
              font-style: normal;
              font-weight: 400;
              font-size: 20px;
              line-height: 24px;
              margin-bottom:40px;
              text-align: center;
              color: #787878;
          }
          .h-line{
              opacity: 0.15;
              background: #707070;
              width:488px;
              margin:0px auto 20px auto
          }
          .action-btns{
              //margin-bottom:20px;
              .submit-action-btn{
                  background:  #103F5E;;
                  border-radius: 16.6275px;
                  width:111px;
                  height:33px;
                  color:#FFFFFF;
                  font-family: 'Lato';
                  font-style: normal;
                  font-weight: 400;
                  font-size: 16px;
                  line-height: 19px;
                  text-align: center;
                  margin-right: 31px;
              }
              .cancel-btn{
                  border: 1.5px solid #F46A6A;
                  border-radius: 16.6275px;
                  color:#F46A6A;
                  font-family: 'Lato';
                  font-style: normal;
                  font-weight: 400;
                  font-size: 16px;
                  line-height: 19px;
                  text-align: center;
                  width:111px;
                  height:33px;
              }
          }
      }
  }
</style>