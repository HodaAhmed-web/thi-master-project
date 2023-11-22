<template>
    <b-modal @hide="refreshPage" id="editAnnouncementMessageModal" size="lg"  class="popover-modal" hide-header hide-footer no-close-on-esc :scrollable='true' ref="editAnnouncementMessageModal">
      <div class="content-cont">
        <p class="header-title">Edit Announcement</p>
        <div class="bold-hint-modal">Editing is not available after the publish time.</div>
        <div class="hint-modal">You will not be able to edit this announcement because it has already been published.</div>
        <hr class="h-line" />
        <div class="action-btns">
            <button @click="refreshPage" class="dismiss-action-btn btn btn-primary" size="md">Okay</button>
        </div>
      </div>
    </b-modal>
</template>

<script>
  export default {
    name: "editAnnouncementMessageModal",
    methods: {
        refreshPage(){
            this.$router.push({ path: `/announcements` });
        }
    }
  }
</script>

<style lang="scss">
    div#editAnnouncementMessageModal {
        // background: #F3F3F3;
        padding-right:0px!important;
        border-radius: 26px;

        div#editAnnouncementMessageModal___BV_modal_content_ {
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
            .bold-hint-modal{
                width: 469px;
                color: #787878;
                text-align: center;
                font-family: Lato;
                font-size: 16px;
                font-style: normal;
                font-weight: 700;
                line-height: 155%; /* 24.8px */
                margin-bottom: 16px;
            }
            .hint-modal{
                width: 469px;
                color: var(--939393, #939393);
                text-align: center;
                font-family: Lato;
                font-size: 16px;
                font-style: normal;
                font-weight: 400;
                line-height: 28.5px; /* 178.125% */
                letter-spacing: 0.25px;
                margin-bottom: 40px;
            }
            .h-line{
                opacity: 0.15;
                background: #707070;
                width:488px;
                margin:0px auto 20px auto
            }
            .action-btns{
                margin-bottom:20px;
                .dismiss-action-btn{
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
                }
            }
        }
    }
    </style>