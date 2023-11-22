<template>
  <div>
    <p class="header-title">Activate User</p>
    <div class="hint-modal">Are you sure you want to <b>“Activate”</b> {{ userName }} ?</div>

    <div class="h-line"></div>

    <div class="btns-cont">
      <button class="submit-action-btn" @click="onConfirmHandler">
        Activate
      </button>
      <button class="cancel-btn" @click="$bvModal.hide(modalId)">
        Cancel
      </button>
    </div>
  </div>
</template>

<script>
import { mapActions } from "vuex";
export default {
  props: {
    userId: {
      type: String,
      default: null,
    },
    userName: {
      type: String,
      default: "User",
    },
    modalId: {
      type: String,
    },
  },
  methods: {
    ...mapActions("users", ["denyUser"]),
    async onConfirmHandler() {
      await this.denyUser([{ user_id: this.userId, active: 1 }]);

      this.$emit("modalConfirmationUpdate");
      this.$bvModal.hide(this.modalId);
    },
  },
};
</script>
<style lang="scss">
div[id*="activateModal_"] {
        // background: #F3F3F3;
        // padding-right:0px!important;
        // border-radius: 26px;

        div[id*="___BV_modal_content_"] {
           width: 580px;
           margin-top: 180px;
           border-radius: 26px;

        }
        .modal-content .modal-body {
            p.header-title {
                font-family: 'Lato';
                font-style: normal;
                font-weight: 700;
                font-size: 17px;
                line-height: 20px;
                margin-bottom: 40px;
                color: #000000;
            }
            .hint-modal{
                font-family: 'Lato';
                font-style: normal;
                font-weight: 400;
                font-size: 20px;
                line-height: 24px;
                
                text-align: center;
                color: #787878;
            }
            .h-line{
                opacity: 0.15;
                background: #707070;
                width:488px;
                height: 1px;
                margin:40px auto 20px auto;
            }
            // .action-btns{
            //     margin-bottom:20px;
            //     button.submit-action-btn{
            //         background:  #103F5E!important;
            //         border-radius: 16.6275px!important;
            //         width:111px!important;
            //         height:33px!important;
            //         color:#FFFFFF!important;
            //         font-family: 'Lato';
            //         font-style: normal;
            //         font-weight: 400!important;
            //         font-size: 16px!important;
            //         line-height: 19px!important;
            //         text-align: center;
            //         margin-right: 31px!important;
            //         display: flex;
            //         align-items: center;
            //         justify-content: center;
            //     }
            //     button.cancel-btn{
            //         border: 1.5px solid #F46A6A;
            //         border-radius: 16.6275px;
            //         color:#F46A6A;
            //         font-family: 'Lato';
            //         font-style: normal;
            //         font-weight: 400;
            //         font-size: 16px;
            //         line-height: 19px;
            //         text-align: center;
            //         width:111px;
            //         height:33px;
            //         display: flex;
            //         align-items: center;
            //         justify-content: center;
            //     }
            // }
            .btns-cont{
              display: flex;
              align-items: center;
              justify-content: center;
              button.submit-action-btn{
                background: #103F5E;
                width: 111px;
                height: 33px;
                border: none;
                color:#FFFFFF;
                    font-family: 'Lato';
                    font-style: normal;
                    border-radius: 16px;
                    font-weight: 400;
                    font-size: 16px;
                    line-height: 19px;
                    text-align: center;
                    margin-right: 31px;
                    display: flex;
                    align-items: center;
                    justify-content: center;

              }
              button.cancel-btn{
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
                    background: #FFFFFF;
              }
            }
        }
    }
</style>