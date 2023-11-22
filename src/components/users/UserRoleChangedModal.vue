<template>
    <b-modal @hide="refreshPage" id="changeRoleByDiffAdminModal" class="popover-modal" hide-header hide-footer no-close-on-esc ref="changeRoleByDiffAdminModal">
        <div class="content-cont">
        <p class="header-title">Permissions Updated</p>
        <div class="hint-modal" v-text="message"></div>
        <!-- action btns  -->
        <hr class="h-line" />
        <div class="action-btns">
            <button @click="refreshPage" class="dismiss-action-btn btn btn-primary" size="md">Okay</button>
        </div>
    </div>
    </b-modal>
</template>

<script>
  export default {
    name: "userRoleChangedModal",
    props: ["permissionsData"],
    data() {
      return {
        message : null
      };
    },
    methods: {
        refreshPage(){
            if(this.$route.name == 'dashboard'){
                window.location.reload();
            }else{
                this.$router.push({ path: `/` });
            }
        }
    },
    watch: {
        permissionsData(data){

            // console.log('dataaaaa', data);
            let siteText = '';
            let userTypeText = '';
            if(data.sites && data.sites.length == 1){
                siteText = 'site';
            }else{
                siteText = 'sites';
            }

            if(data.userTypes && data.userTypes.length == 1){
                userTypeText = 'user type';
            }else{
                userTypeText = 'user types';
            }

            let sites = [...new Set(data.sites)];
            let userTypes = [...new Set(data.userTypes)];
            sites = '"' + sites.join('" , "') + '"';
            userTypes = '"' + userTypes.join('" , "') + '"';

            // console.log('this.sitesNames', this.sitesNames);
            // console.log('this.userTypesNames', this.userTypesNames);

            if(data.oldRole && data.newRole ){
                this.message = `Your user role has been changed from "${data.oldRole.name}" to "${data.newRole.name}" and you will be able to access all the data related 
                to ${sites} ${siteText} and ${userTypes} ${userTypeText}. The pages you are allowed to access will change.`
            }else{
                this.message = `Your permissions have been updated and you will be able to access all the data related to ${sites} ${siteText} and ${userTypes} ${userTypeText}.`
            }
        }
    },
  }
</script>

<style lang="scss">
    div#changeRoleByDiffAdminModal{
        // background: #F3F3F3;
        padding-right:0px!important;
        border-radius: 26px;

        div#changeRoleByDiffAdminModal___BV_modal_content_ {
            width:580px;
            // position: absolute;
            top: 50px;
            // left: 30px;
            border-radius: 26px;

        }
        .modal-content .modal-body {
            padding: 0px !important; 
            // border-radius: 26px;
            p.header-title {
                font-family: 'Lato';
                font-style: normal;
                font-weight: 700;
                font-size: 17px;
                line-height: 20px;
                margin:41px auto 36px 40px;
                color: #000000;
            }
            .hint-modal{
                font-family: 'Lato';
                font-style: normal;
                font-weight: 400;
                font-size: 16px;
                line-height: 28px;
                margin:0 55px 40px 55px;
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