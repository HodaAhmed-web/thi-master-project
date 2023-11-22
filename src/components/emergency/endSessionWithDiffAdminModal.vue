<template>
    <!-- End Sessin With Diff Admin Modal  -->
    <b-modal @hide="goToSessionEnded" id="endSessionWithDiffAdminModal" class="popover-modal" hide-header hide-footer no-close-on-esc ref="endSessionWithDiffAdminModal">
        <div class="content-cont">
            <div class="headerwith-title d-flex">
                <p class="headerr-title">Current Session Ended</p>
                <svg class="closeEndSessionButton" @click="goToSessionEnded" width="22" height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M11 0C4.91333 0 0 4.91333 0 11C0 17.0867 4.91333 22 11 22C17.0867 22 22 17.0867 22 11C22 4.91333 17.0867 0 11 0ZM16.5978 14.7156C17.1111 15.2289 17.1111 16.06 16.5978 16.5733C16.3289 16.8422 16.0111 16.9644 15.6689 16.9644C15.3267 16.9644 14.9844 16.8422 14.74 16.5733L11.0733 12.9067L7.38222 16.5733C7.11333 16.8422 6.79556 16.9644 6.45333 16.9644C6.11111 16.9644 5.76889 16.8422 5.52444 16.5733C5.01111 16.06 5.01111 15.2289 5.52444 14.7156L9.21556 11.0244L5.52444 7.35778C5.01111 6.84444 5.01111 6.01333 5.52444 5.5C6.03778 4.98667 6.86889 4.98667 7.38222 5.5L11.0733 9.19111L14.7644 5.5C15.2778 4.98667 16.1089 4.98667 16.6222 5.5C17.1356 6.01333 17.1356 6.84444 16.6222 7.35778L12.9311 11.0489L16.5978 14.7156Z" fill="#F46A6A"/>
                </svg>
            </div>
            <div class="hint-modal">Session ended by admin ({{ diffAdminEndSessionName }})</div>
        </div>
    </b-modal>

</template>

<script>
  export default {
    name: "endSessionWithDiffAdminModal",
    props: ["diffAdminEndSessionName", "sessionName", "sessionId"],
    methods: {
        goToSessionEnded(){
            document.getElementById("preloader").style.display = "block";
            document.getElementById("status").style.display = "block";
            window.location.href = `${process.env.VUE_APP_DOMAIN}/emergency-sessions/${this.sessionName}/${this.sessionId}`;
        },
    },
  }
</script>

<style lang="scss">
div#endSessionWithDiffAdminModal {
    padding: right 0px !important;
    // background:  #E5E5E5;
    div#endSessionWithDiffAdminModal___BV_modal_content_ {
        width: 355px;
        position: absolute;
        top: 220px;
        margin-left: 120px;
        background: #FFFFFF;
        box-shadow: 0px 1px 40px 3px rgb(0 0 0 / 5%);
        border-radius: 13px;
    }
    .modal-content .modal-body {
        padding: 0px!important; 
        padding-bottom: 0px!important; 
        border-radius: 0px!important;
        p.headerr-title {
            font-family: 'Lato';
            font-style: normal;
            font-weight: 700;
            font-size: 14px;
            line-height: 17px;
            text-align: center;
            color: #C7C7C7;
            margin: 30px 64px 24px auto;
        }
        svg {
            margin: 21px 21px 0px 0px;
        }
        .hint-modal {
            font-family: 'Lato';
            font-style: normal;
            font-weight: 400;
            font-size: 14px;
            line-height: 24px;
            text-align: center;
            color: #495057;
            margin: 0px auto 30px auto;
        }
    }
}
</style>