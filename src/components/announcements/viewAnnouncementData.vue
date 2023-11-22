<template>
  <div class="announcement-card">
    <div class="d-flex modal-title-head">        
      <div class="title-head">
        <p style="text-align:center">Announcement Preview</p>
      </div>
      <svg @click="$bvModal.hide('announcement-data-modal')" class="closeAnnouncementData" width="22"
        height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"> 
          <path d="M11 0C4.91333 0 0 4.91333 0 11C0 17.0867 4.91333 22 11 22C17.0867 22 22 17.0867 22 11C22 4.91333 17.0867 0 11 0ZM16.5978 14.7156C17.1111 15.2289 17.1111 16.06 16.5978 16.5733C16.3289 16.8422 16.0111 16.9644 15.6689 16.9644C15.3267 16.9644 14.9844 16.8422 14.74 16.5733L11.0733 12.9067L7.38222 16.5733C7.11333 16.8422 6.79556 16.9644 6.45333 16.9644C6.11111 16.9644 5.76889 16.8422 5.52444 16.5733C5.01111 16.06 5.01111 15.2289 5.52444 14.7156L9.21556 11.0244L5.52444 7.35778C5.01111 6.84444 5.01111 6.01333 5.52444 5.5C6.03778 4.98667 6.86889 4.98667 7.38222 5.5L11.0733 9.19111L14.7644 5.5C15.2778 4.98667 16.1089 4.98667 16.6222 5.5C17.1356 6.01333 17.1356 6.84444 16.6222 7.35778L12.9311 11.0489L16.5978 14.7156Z" 
          fill="#F46A6A"/>
      </svg>
    </div>
      <div>
        <b-spinner style="right: 48%;top: 60%;" v-if="isLoading" variant="secondary" role="status" size="sm" class="wizard-spinner "/>
        <div v-else>
          <p class="announcement-title">{{ title }}</p>
          <div class="d-flex justify-content-center flex-wrap" style="width: 416px;">
              <span v-if="urgent" class="urgent-announcement-user-type">Urgent</span>
              <span v-for="(userType, i) in userTypes" :key="i" class="announcement-user-type">{{ userType }}</span>
          </div>
          <div class="announcement-description-container">
              <p class="announcement-description" v-html="description"></p>
          </div>
          <div v-if="url" class="announcement-url mt-32">
            <a target="_blank" :href="url" >{{ url }} </a>
          </div>
          <p class="announcement-data mt-32">Publish time: {{ publishDate }} </p>
          <p class="announcement-data mt-32">Expiry time:  {{ expiryDate }}</p>
          <p class="announcement-data mt-18">Created at: {{ createdAt }} by ({{ createdby }})</p>
        </div>
      </div>
  </div>
</template>

<script>
  import { mapActions, mapGetters } from "vuex";
  import moment from "moment";

  export default {
    name: "viewAnnouncementData",
    components: { 

    },
    data() {
      return {
        title : null,
        urgent : false,
        userTypes : [],
        description : null,
        url : null,
        publishDate : null,
        expiryDate : null,
        createdAt : null,
        createdby : null,
        isLoading : false,
      };
    },
    methods: {
      ...mapActions("announcements", [ "fetchAnnouncement" ]),
    },
    computed: {
      ...mapGetters("users", ["getModalState"]),
      ...mapGetters("modal", ["getModalInfo"]),
    },
    watch: {
        getModalState(state) {
          state && this.$bvModal.hide("announcement-data-modal");
        },
      },
    async beforeMount() {
      this.isLoading = true,
      console.log('this.getModalInfo', this.getModalInfo);
      if(this.getModalInfo){
        await this.fetchAnnouncement(this.getModalInfo).then((data)=>{
          this.title = data.title;
          this.description = JSON.parse(data.description);
          this.url = data.url;
          this.urgent = data.urgent ? true : false;
          if(data.userTypes){
            data.userTypes.map((userType)=>{
                this.userTypes.push(userType.name);
            });
          }
          this.publishDate = moment(data.publish_date).format('DD/MM/YYYY - hh:mm A');
          this.expiryDate = data.expiry_date ? moment(data.expiry_date).format('DD/MM/YYYY - hh:mm A') : 'Never';
          this.createdAt = moment(data.created_at).format('DD/MM/YYYY - hh:mm A');
          this.createdby = data.created_by.fullName;
          this.isLoading = false;
        });

      }
    },
    destroyed(){
      this.title = null;
      this.description = null;
      this.url = null;
      this.urgent = null;
      this.userTypes = null;
      this.publishDate = null;
      this.expiryDate = null;
      this.createdAt = null;
      this.createdby = null;
      this.isLoading = false;
    },
  };
</script>

<style lang="scss">
  div#announcement-data-modal {
    div#announcement-data-modal___BV_modal_content_ {
      width: 492px!important;
      background: #FFFFFF;
      box-shadow: 0px 1px 40px 3px rgb(0 0 0 / 5%);
      border-radius: 26px !important;
      div#announcement-data-modal___BV_modal_body_{
        padding: 40px 38px!important;
        .modal-title-head{
            .title-head {
              font-family: 'Lato';
              font-style: normal;
              font-weight: 700;
              font-size: 17px;
              line-height: 20px; 
              margin:0px auto 32px auto;
              color: #000000;
              /*margin-right: 141px;*/
              p{
                font-family: 'Lato';
                font-style: normal;
                font-weight: 700;
                font-size: 17px;
                line-height: 20px;
                margin-bottom: 0px!important;
              }
            }
        }

        .closeAnnouncementData{
          margin-top: -8px;
          margin-right: -6px;
          cursor: pointer;  
        }


        .announcement-title{
          width: 416px;
          color: #495057;
          text-align: center;
          font-family: Lato;
          font-size: 16px;
          font-style: normal;
          font-weight: 600;
          line-height: normal;
          margin: 0px auto 16px auto;
          /*text-align: left;*/
        }
        .announcement-user-type {
            margin-right: 8px;
            margin-top: 8px;
            display: inline-flex;
            height: 28px;
            padding: 11px 11px 11px 14px;
            align-items: center;
            /*gap: 14px;*/
            flex-shrink: 0;
            border-radius: 31px;
            background: #F2F2F2;
            color: #495057;
            font-family: Lato;
            font-size: 14px;
            font-style: normal;
            font-weight: 500;
            line-height: 17px; /* 121.429% */
            letter-spacing: 0.25px;
            &:last-child{
              margin-right: 0px!important;
              margin-top: 8px!important;
            }
        }

        .urgent-announcement-user-type {
            margin-right: 8px;
            display: inline-flex;
            margin-top: 8px;
            height: 28px;
            padding: 11px 11px 11px 14px;
            align-items: center;
            gap: 14px;
            flex-shrink: 0;
            border-radius: 31px;
            background: var(--Error, #F46A6A);
            color: #FFF;
            font-family: Lato;
            font-size: 14px;
            font-style: normal;
            font-weight: 500;
            line-height: 17px; /* 121.429% */
            letter-spacing: 0.25px;
        }
          .announcement-description-container{
            margin-bottom: 32px;
          }
        .announcement-description {
            width: 416px;
            line-break: auto;
            margin-top: 21px;
            
            flex-shrink: 0;
            color: #495057;
            font-family: Lato;
            font-size: 16px;
            font-style: normal;
            font-weight: 400;
            line-height: 24px; /* 150% */
        }
        
        .announcement-data {
            color: var(--787878, #787878);
            font-family: Lato;
            font-size: 14px;
            font-style: normal;
            font-weight: 600;
            margin-bottom: 0px!important;
            line-height: 24px; /* 171.429% */
        }

        .announcement-url{
          width: 416px !important;
        }
      }
    }
  }
</style>
