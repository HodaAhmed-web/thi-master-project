<template>
    <div>
      <DxDropDownButton
        :items="items"
        :drop-down-options="{ width: 140, maxHeight: 179 }"
        :scrollable="true"
        id="AnnouncementActionsCell"
        class="announcementsActions"
        :text="'Select Actions'"
        itemTemplate="actionsTemp"
      >
          <template #actionsTemp="{ data }">
            <div class="dropdown-wrapper announcementsActionsDropdown" title="" v-b-modal="data.modalId ? data.modalId : null"
              @click="data.modalId ? setAnnouncementData(announcementData) : editAnnouncement(announcementData)"
              :class="{ 'announcements-actions-seperator' : data.id != 'delete' && data.text != items.filter(item => item.visible)[items.filter(item => item.visible).length - 1].text,
                'high-announcements-actions-seperator' : data.id == 'edit' && data.text != items.filter(item => item.visible)[items.filter(item => item.visible).length - 1].text }">
                <div class="dropdown-items announcements-items" :class="{ 'red-remove': data.id == 'delete' }" title="" >
                {{ data.text }}
                </div>                
            </div>
          </template>
        </DxDropDownButton>

        <template>
          <button class="custom-preview-announcements d-inline" v-b-modal="'announcement-data-modal'"
            @click="setAnnouncementData(announcementData)">Preview
          </button>
        </template>
    </div>
</template>
  
  <script>
  import DxDropDownButton from "devextreme-vue/drop-down-button";
  import { mapActions } from "vuex";
  export default {
    name: "announcementsActions",
    props: ["announcementData"],
    components: {
      DxDropDownButton
    },
    data() {
      return {
        items: [],
      }
    },
    methods: {
      ...mapActions("modal", ["setData"]),
      setAnnouncementData(data){  
        console.log('setData', data);
        this.setData(data.id);
      },
      editAnnouncement(announcement){
        this.$router.push({
          path: "/add-announcement",
          query: {
            id: announcement.id,
          },
        });
      },
    },
    beforeMount() {
      // console.log('this.announcementData', this.announcementData);
      // setTimeout(()=>{
      //   let bodyElement = document.querySelector('body');
      //   bodyElement.classList.add('transformAnnouncementsActionsList');
      //   let element = document.querySelector('.announcementsActions .dx-buttongroup .dx-buttongroup-wrapper .dx-buttongroup-item  .dx-button-content .dx-icon-spindown');
      //   element.classList.remove('dx-icon-spindown');
      //   element.classList.add('dx-icon-overflow');
      //   // console.log('element', element);
      // },100)

      // let expiry_date = new Date(this.announcementData.expiry_date);
      let currentDateTime = new Date();
      let publish_date = new Date(this.announcementData.publish_date);
      
      this.items.push(
        {
          id : 'edit',
          text: "Edit",
          visible: publish_date > currentDateTime ? true : false
        },
        {
          id : 'delete',
          text: "Delete",
          modalId: "deleteAnnouncementModal",
          visible: true
        }, // deleteModal
      );
    },
    destroyed(){
      // let bodyElement = document.querySelector('body');
      //   bodyElement.classList.remove('transformAnnouncementsActionsList');
    },
  };
  </script>
  
  <style lang="scss">
    .dx-button-text{
      font-family: Lato;
      font-style: normal;
      font-weight: 400;
      font-size: 16px;
      line-height: 19px;
      text-align: center;
      // color: #fff;
      margin-left: -9px;
    }
  .dropdown-wrapper {
    padding: 0;
  
    .dropdown-items {
      font-family: "Lato";
        font-style: normal;
        font-weight: 400;
        font-size: 16px !important;
      // line-height: 19px;
        text-align: center;
        line-height: 19px !important;
        color: #787878 !important;
        // padding-right: 24px !important;
        margin:12px auto 12px auto !important;
        white-space: break-spaces;
    }
    .red-remove {
      color: #f46a6a !important;
      // padding-bottom: 10px !important;
    }
  }
  
  .announcementsActions.dx-widget.dx-dropdownbutton .dx-buttongroup .dx-widget {
    color: #fff !important;
      background-color: #103F5E !important;
      border-color: #103F5E !important;
      width: 141px !important;
      height: 27px !important;
      border-radius: 4px;
      font-family: Lato;
      font-style: normal;
      font-weight: 400;
      font-size: 16px;
      line-height: 19px;
      text-align: center;
      // margin-top: 5px;
  
      .dx-button-mode-outlined.dx-state-disabled .dx-button-text {
        color:#FFFFFF;
      }
  }
  
  .announcements-actions-seperator{
    border-bottom: 1px solid #e0e0e0 !important;
  }
  .high-announcements-actions-seperator{
    border-bottom: 5px solid #e0e0e0 !important;
  }
  .dx-scrollable-scroll.dx-state-invisible, .dx-scrollable-scroll-content {
      background: #666666!important;
        border-radius: 8.5px!important;
        // height: 30%!important;
  }
  .dx-scrollable-scrollbar.dx-widget.dx-scrollbar-vertical.dx-scrollbar-hoverable {
    background: #ededed!important;
        // height: 100%!important;
        border-radius: 8.5px!important;
       box-shadow: inset 0 0 6px rgba(0, 0, 0, 0.3)!important;
  }
  // .dx-overlay-content.dx-popup-normal.dx-resizable.dx-popup-flex-height {
  //   align-items: center !important;
  //   background: #ffffff !important;
  //   box-shadow: 0px 4px 4px rgba(0, 0, 0, 0.25) !important;
  //   border-radius: 6px !important;
  //   text-align: center !important;
  //   min-width: 142px !important;
  //   max-height: 179px !important;
  //   margin-top: 6px !important;
  //   overflow-y: scroll;
  // }
  </style>
  
  <style lang="scss" scoped>
  .custom-preview-announcements{
    // margin-left: 25px;
    position:relative;
    top:0px;
    left:0px;
    margin-right:10px;
    width: 146px;
    height: 27px;
    color: #ffffff;
    background: #2680EB;
    border-radius: 72px;
    border: none !important;
    font-family: "Lato";
    font-style: normal;
    font-weight: 400;
    font-size: 16px;
    line-height: 19px;
    text-align: center;
    }
    .custom-signinout:disabled {
      opacity: 0.4;
      color: #FFFFFF;
  }
  </style>
  
  