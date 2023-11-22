
<template >
  <b-modal @show="showStartSessionModal" @hidden="hideStartSessionModal" :static="true" id="startSessionModal" class="popover-modal" hide-header hide-footer no-close-on-esc scrollable ref="startSessionModal">
      <div class="modal-details">

        <div class="d-flex title-con">
          <div v-if="allSitesHaveActiveSession" class="modal-title-head-sites-have-session">
            <p style="text-align:center">Can’t start a session</p>
          </div>
          
          <div v-else class="modal-title-head">
            <p style="text-align:center">Start Session</p>
          </div>
          <svg class="closeStartSessionModal" :class="allSitesHaveActiveSession?'aletClosingMsg':''" @click="$bvModal.hide('startSessionModal')" width="22"
            height="22" viewBox="0 0 22 22" fill="none" xmlns="http://www.w3.org/2000/svg"> 
              <path d="M11 0C4.91333 0 0 4.91333 0 11C0 17.0867 4.91333 22 11 22C17.0867 22 22 17.0867 22 11C22 4.91333 17.0867 0 11 0ZM16.5978 14.7156C17.1111 15.2289 17.1111 16.06 16.5978 16.5733C16.3289 16.8422 16.0111 16.9644 15.6689 16.9644C15.3267 16.9644 14.9844 16.8422 14.74 16.5733L11.0733 12.9067L7.38222 16.5733C7.11333 16.8422 6.79556 16.9644 6.45333 16.9644C6.11111 16.9644 5.76889 16.8422 5.52444 16.5733C5.01111 16.06 5.01111 15.2289 5.52444 14.7156L9.21556 11.0244L5.52444 7.35778C5.01111 6.84444 5.01111 6.01333 5.52444 5.5C6.03778 4.98667 6.86889 4.98667 7.38222 5.5L11.0733 9.19111L14.7644 5.5C15.2778 4.98667 16.1089 4.98667 16.6222 5.5C17.1356 6.01333 17.1356 6.84444 16.6222 7.35778L12.9311 11.0489L16.5978 14.7156Z" 
              fill="#F46A6A"/>
          </svg>
        </div>
        <div v-if="allSitesHaveActiveSession" class="warningMsg">
          Sorry, you can’t start a new session because all areas are already active in other sessions.
        </div>
        <div v-else>
          <form-wizard class="custom-form-wizard form" ref="wizard" color="#103F5E" step-size="xs" @on-complete="onSubmit">

            <!-- Step 1  -->
            <tab-content v-if="showTypeTab">
              <div class="form-group m-d-gruop emergency-type">
                <input maxlength="33" v-model="type" type="text" class="form-control" id="type" required />
                <label for="type">Emergency Type (Optional)</label>
              </div>
            </tab-content>
            
            <!-- step 2 -->
            <tab-content v-if="showSitesTab">
              <div class="sitesTreeview">
                <p class="sites-text-header">Select emergency site & area</p>
                <DxTreeView id="treeview" :ref="treeViewRef" width="100%" :height="450" :items="sitesOptions" :select-by-click="true"
                show-check-boxes-mode="selectAll" selection-mode="multiple" :select-nodes-recursive="true" @selection-changed="treeViewSelectionChanged"
                @content-ready="treeViewContentReady">

                  <template #item="item">
                      <div class="d-flex"><span class="disabled-area">{{ item.data.label }}</span> <span v-if="item.data.disabled" class="area-have-session "> <p v-if="item.data.isSite">(All areas are active in sessions) </p> <p v-else> (Active in a session)</p></span></div>
                  </template>

                </DxTreeView>
              </div>
            </tab-content>
          
            <div slot="footer" slot-scope="props">

              <div style="position: relative; bottom: 0" class="mt-5">
                <div class="wizard-footer-left" :class="{ 'left-align': props.activeTabIndex > 0 }">
                  <wizard-button :disabled="props.activeTabIndex == 0" @click.native="previousTab()">Back</wizard-button>
                </div>

                <div class="wizard-footer-right">
                  <wizard-button :disabled="props.activeTabIndex == 1" @click.native="nextTab()">Next</wizard-button>
                </div>
              </div>
  
            </div>
          </form-wizard>
        </div>

        <div v-if="!allSitesHaveActiveSession" class="action-btns">
          <button @click="onSubmit()" type="submit" :disabled="selectedSites.length == 0 ? true : submitted ? true : false" class="start-session-btn btn btn-primary" size="lg">START SESSION</button>
        </div>
      </div>
  </b-modal>
</template>

<script>
import { mapActions, mapGetters } from "vuex";
import DxTreeView from 'devextreme-vue/tree-view';
import { FormWizard, TabContent, WizardButton } from "vue-form-wizard";

import moment from "moment";
const treeViewRef = 'treeView';
const WizardRef = 'wizard';

export default {
    name: "startSessionForm",
    components: {
        DxTreeView,
        FormWizard,
        TabContent,
        WizardButton,
    },
    data() {
        return {
          treeViewRef,
          WizardRef,
          showTypeTab : false,
          showSitesTab : false,
          selectedSites: [],
          selectedAreas: [],
          allSitesIds: [],
          allAreasIds: [],
          sitesOptions:[],
          type: null,
          allSitesHaveActiveSession : false,
          submitted : false,
          areasWithSession : {},
        };
    },
    computed: {
      ...mapGetters("emergency", [ "getAreasWithSession" ]),
      treeView() {
        return this.$refs[this.treeViewRef].instance;
      },
      // treeViewSelectionRemoved(){
      //   console.log('cc');
      //   return this.$refs[this.treeViewRef].unselectAll;
      // },
    },
    methods: {
      ...mapActions("emergency", [
          "startSession",
          "fetchAreasWithSession"
      ]),
      onSubmit() {
        this.submitted = true;
        const { startSession , allSitesIds, allAreasIds, selectedSites, type} = this;
        let filteredAreaIds = selectedSites.filter(id => !allSitesIds.includes(id));
        filteredAreaIds = filteredAreaIds.filter(id => !allAreasIds.includes(id));

        // console.log('filteredAreaIds',filteredAreaIds);

        let formData = new FormData();
        for (var i = 0; i < filteredAreaIds.length; i++) {
          formData.append('areaIds[]', filteredAreaIds[i]);
        }
        formData.append('type', type);
        startSession(formData).then(()=>{
            document.getElementById("preloader").style.display = "block";
            document.getElementById("status").style.display = "block";  
        });

      },
      treeViewSelectionChanged(e) {
        this.syncSelection(e.component);
        // console.log('this.selectedSites',this.selectedSites);
      },
      treeViewContentReady(e) {
        this.syncSelection(e.component);
      },
      syncSelection(treeView) {
        const selectedSites = treeView.getSelectedNodes().map((node) => node.itemData.id);
        this.selectedSites = selectedSites;
        // console.log(this.selectedSites);
      },
      hideStartSessionModal(){
        this.removeAlignModalCenter();
        this.showSitesTab = false;
        if(this.$refs[this.treeViewRef]) {
          this.$refs[this.treeViewRef].instance.unselectAll();
          this.$refs[this.treeViewRef].instance.collapseAll();
        }
        // console.log('this.selectedSites',this.selectedSites);
      },
      showStartSessionModal(){
        this.addAlignModalCenter('alignModalCenter');
        this.showTypeTab = true;
        this.type = `Emergency (${moment(new Date()).format("DD/MM/YYYY - hh:mm A")})`;
        if(this.type) this.showSitesTab = true;
      },
      previousTab(){
        this.$refs[this.WizardRef].prevTab();
        this.addAlignModalCenter('alignModalCenter');
      },
      nextTab(){
        this.$refs[this.WizardRef].nextTab();
        this.removeAlignModalCenter();
      },
      addAlignModalCenter(className){
        setTimeout(()=>{
          let alignModalCenter = document.querySelector('#startSessionModal___BV_modal_content_');
          alignModalCenter.classList.add(className);
        },110);
      },
      removeAlignModalCenter(){ 
        setTimeout(()=>{
          let alignModalCenter = document.querySelector('#startSessionModal___BV_modal_content_');
          alignModalCenter.classList.remove("alignModalCenter");
        },110);
      },
      addTransactionModalCenter(){
        setTimeout(()=>{
          let transactionModalCenter = document.querySelector('#startSessionModal___BV_modal_content_');
          transactionModalCenter.classList.add("addTansaction");
        },110);
      },
    },
    beforeMount() {
      this.fetchAreasWithSession().then((data)=>{
        this.areasWithSession = data.data;
        // console.log('this.areasWithSession', this.areasWithSession);
        if(this.areasWithSession && this.areasWithSession.allSiteHaveSession){
          this.allSitesHaveActiveSession = true;
          this.addAlignModalCenter('alignAlertModalCenter');
        }else{
          this.addTransactionModalCenter();
          this.addAlignModalCenter('alignModalCenter');
        }  
      
        this.areasWithSession && this.areasWithSession.data.length > 0 ? this.areasWithSession.data.map((site) => {
          this.allSitesIds.push(site.id);

          if(site.have_session){
            delete site.items;
          }

          this.sitesOptions.push({
            id: site.id,
            label: site.label,
            disabled: (site.have_session) ? true : false,
            isSite: true,
            items: site.items
              ? site.items.map((item) => {
                  if(item.have_session) this.allAreasIds.push(item.id);
                  return {
                    id: item.id,
                    label: item.label,
                    disabled: (item.have_session) ? true : false,
                    expanded: (item.have_session) ? true : false,
                    items: item.items
                      ? item.items.map((item2) => {
                        if(item2.have_session) this.allAreasIds.push(item2.id);
                          return {
                            id: item2.id,
                            label: item2.label,
                            disabled: (item2.have_session) ? true : false,
                            expanded: (item2.have_session) ? true : false,
                            items: item2.items
                              ? item2.items.map((item3) => {
                                if(item3.have_session) this.allAreasIds.push(item3.id);
                                  return {
                                    id: item3.id,
                                    label: item3.label,
                                    disabled: (item3.have_session) ? true : false,
                                    expanded: (item3.have_session) ? true : false,
                                    items: item3.items
                                      ? item3.items.map((item4) => {
                                        if(item4.have_session) this.allAreasIds.push(item4.id);
                                          return {
                                            id: item4.id,
                                            label: item4.label,
                                            disabled: (item4.have_session) ? true : false,
                                            expanded: (item4.have_session) ? true : false,
                                            items: item4.items
                                              ? item4.items.map((item5) => {
                                                if(item5.have_session) this.allAreasIds.push(item5.id);
                                                  return {
                                                    id: item5.id,
                                                    label: item5.label,
                                                    disabled: (item5.have_session) ? true : false,
                                                    expanded: (item5.have_session) ? true : false,
                                                    items: item5.items,
                                                  };
                                                })
                                              : [],
                                          };
                                        })
                                      : [],
                                  };
                                })
                              : [],
                          };
                        })
                      : [],
                  };
              })
            : [],                
          });
        }) : [];   
      });
    },
    created() {
      this.type = `Emergency (${moment(new Date()).format("DD/MM/YYYY - hh:mm A")})`;
      // console.log('sitesOptions',this.sitesOptions);
      // console.log('allSitesIds',this.allSitesIds);
      // console.log('allAreasIds',this.allAreasIds);
      // console.log('this.getAreasWithSession',this.getAreasWithSession.data);
    },
  };
</script>

<style lang="scss">
// ul.dx-treeview-node-container li  {
//   color: red!important;

// }
ul.dx-treeview-node-container.dx-treeview-node-container-opened li .d-flex.dx-template-wrapper.dx-item-content.dx-treeview-item-content{
  font-family: 'Lato';
font-style: normal;
font-weight: 400!important;
font-size: 16px!important;
line-height: 19px!important;

color: #787878;
}
.dx-treeview-toggle-item-visibility.dx-treeview-toggle-item-visibility-opened::before{
content:"\25B4";
font: 24px/24px DXIcons;
color:#636161;
top: 40%;
  margin-top: -12px;
  left: 50%;
}
.dx-treeview-toggle-item-visibility::before{
content: "\25BE";
font: 24px/24px DXIcons;
color:#636161;
top: 45%;
  margin-top: -12px;
  left: 50%;
}
div#startSessionModal {
    // background: #F3F3F3;
  // .modal-dialog.modal-md.modal-dialog-scrollable {
  //   // margin: 126px auto 126px auto;
  // }

  div#startSessionModal___BV_modal_content_ {
    // position: absolute;
    width: 491px;
    /* height: 430px; */
    /* left: 430px; */
    // top: 100px;
    background: #FFFFFF;
    box-shadow: 0px 1px 40px 3px rgb(0 0 0 / 5%);
    border-radius: 26px;
    div#startSessionModal___BV_modal_body_{
      padding:0px!important;
      // background: red;
      .aletClosingMsg{
        margin-top: 22px;
        margin-right:22px;
      }
      .modal-details{
        .title-con{
          .modal-title-head {
          font-family: 'Lato';
          font-style: normal;
          font-weight: 700;
          font-size: 17px;
          line-height: 20px;
          margin:33px auto 48px auto;
          color: #000000;
          margin-right: 141px;
          p{
            font-family: 'Lato';
          font-style: normal;
          font-weight: 700;
          font-size: 17px;
          line-height: 20px;
          }
        }
        }
 

    .dx-checkbox-icon {
  width: 17px;
  height: 17px;
  border: 3px solid #9F9F9F;
  
  border-radius: 3px;
  }
  .dx-treeview-select-all-item .dx-checkbox-text {
  padding-left: 14px;
  font-family: 'Lato';
    font-style: normal;
    font-weight: 700;
    font-size: 16px;
    line-height: 19px;

    color: #787878;
  }
  div#treeview {
    .dx-scrollable-wrapper {
      width: 410px;
      margin-left: -35px;
}
.dx-widget.dx-checkbox.dx-checkbox-has-text.dx-treeview-select-all-item {
border: none;
  // margin-bottom: 35px;
}
.d-flex.dx-template-wrapper.dx-item-content.dx-treeview-item-content {
font-family: 'Lato';
  font-style: normal;
  font-weight: 700;
  font-size: 16px;
  line-height: 19px;
  color: #787878;
}
.dx-checkbox-checked .dx-checkbox-icon,.dx-checkbox-indeterminate .dx-checkbox-icon{
background: #787878;
}
.dx-checkbox-checked .dx-checkbox-icon{
border: solid 3px #787878;
}
}
  
    }
  }
  }
  
  div.modal-title-head-sites-have-session {
    margin:30px auto 24px auto;
    font-family: 'Lato';
font-style: normal;
font-weight: 700;
font-size: 14px;
line-height: 17px;
/* identical to box height */

text-align: center;

color: #C7C7C7;
  }

  .form-control {
    background-color: #f2f2f2;
    border-color: #f2f2f2;
  }

  .warningMsg {
    color: #495057;
    font-family: "Lato";
    font-style: normal;
    font-weight: 400!important;
    font-size: 14px!important;
    line-height: 24px!important;
    text-align: center;
    width: 270px!important;
    margin: 0px auto 40px auto;
    // padding:0 26px 32px 26px;
    // margin-right: 26px;
    // margin-bottom: 32px;
    // margin-left: 26px;
  }

  .closeStartSessionModal{
    // float: right;
    margin-top: 33px;
    margin-right: 33px;
    cursor: pointer;  
  }
  .dx-state-disabled.dx-item.dx-treeview-item {
    .d-flex.dx-template-wrapper.dx-item-content.dx-treeview-item-content{
      span.disabled-area{
        font-family: 'Lato';
      font-style: normal;
      font-weight: 400;
      font-size: 16px;
      line-height: 19px;

      color: #787878;

      opacity: 0.2;
      }
      
    }
    .area-have-session{
      font-family: 'Lato';
      font-style: normal;
      font-weight: 500;
      font-size: 14px;
      line-height: 17px;
      color: #34C38F;
      margin-left: 15px;
    }
}

  .action-btns{
    // margin-bottom: 20px;
    .start-session-btn {
      width: 415px;
      margin-top: 28px;
      margin-bottom: 38px;
      border-radius: 22px;
      background-color: #103f5e;
      font-weight: 700;
      font-size: 16px;
      line-height: 17px;
      color: #ffffff;
      height: 44px;
    }
    .start-session-btn:disabled {
      cursor: not-allowed;
      opacity: 0.65;
    }

    .start-btn{
      background:  #103F5E;;
      border-radius: 16.6275px;
      width:111px;
      height:33px;
      color:#FFFFFF;
      font-family: 'Lato';
      font-style: normal;
      font-weight: 400;
      font-size: 16px;
      line-height: 15px;
      text-align: center;
      margin-right: 31px;
    }
  }

  .width-40 {
    width: 40%;
  }

  .dx-field-label {
    height: 100vh !important;
  }

  .custom-form-wizard {
    padding: 0;
    position: relative;
    // height: 600px;
    .wizard-progress-with-circle {
      display: none;
    }

    .wizard-navigation {
      position: relative;
      bottom: 0;
      // right: 10px;
    }

    .wizard-nav {
      position: absolute !important;
      left: 52%;
      transform: translate(-50%, -50%);
      bottom: -55px;
      margin-bottom: 0 !important;
      li {
        margin-right: 15px;
        margin-top: 0;
        a {
          // .wizard-icon-circle.checked {
          //   border: 3px solid red!important;
          // }
          .wizard-icon-circle {
            height: 7px;
            width: 7px;
            border: 1px solid #C7C7C7!important;
            background-color: #C7C7C7!important;
            
            
            .wizard-icon-container {
              .wizard-icon {
                display: none !important;
              }
            }
            .wizard-icon {
              display: none !important;
            }
          }
           
        }
      }
    }
    .dx-treeview-item.dx-state-disabled {
      opacity: 1;
    }
    /////// bullets////////
    // .wizard-nav li a .wizard-icon-circle:active{
    //         background: red!important;
    //         color: red!important;
    //       }
    .wizard-tab-content,
    .wizard-card-footer {
      padding: 0 !important;
    }
    .wizard-card-footer {
      .wizard-footer-left,
      .wizard-footer-right {
        transform: translate(-50%, -50%);
        // bottom: 65px;
        // background-color: red;
      }
      .wizard-footer-left button:disabled,.wizard-footer-right button:disabled{
        font-family: 'Lato';
        font-style: normal;
        font-weight: 700!important;
        font-size: 16px!important;
        line-height: 17px!important;
        /* identical to box height, or 106% */

        letter-spacing: 0.25px;

        color: rgba(96, 96, 96, 0.87)!important;

        opacity: 0.2!important;
      }
      .wizard-footer-left {
        button {
          float: left;
          position: relative;
          top: -3px;
          left: 165px;
          background: none;
          border: none;
          padding: 0;
          font-family: 'Lato';
          font-style: normal;
          font-weight: 700;
          font-size: 16px;
          line-height: 17px;
          /* identical to box height, or 106% */

          letter-spacing: 0.25px;

          /* Main Button */

          color: #103F5E;
          margin-bottom: 0;
          min-width:50px;
         
        }
      }
      
      .wizard-footer-right {
        position: absolute;
        right: 115px;
        top: -5px;
        
        button {
          background: none;
          border: none;
          padding: 0;
          font-family: 'Lato';
          font-style: normal;
          font-weight: 700;
          font-size: 16px;
          line-height: 17px;
          /* identical to box height, or 106% */

          letter-spacing: 0.25px;

          /* Main Button */

          color: #103F5E;
          margin-bottom: 0;
          min-width:50px;
         
        }
        // .wizard-btn {
        // display: none;
        // }
      }
    }

    .emergency-type{
      width: 416px;
      margin: auto;
      margin-bottom: 48px;
    }

    .sitesTreeview{
      margin-right: 48px;
      margin-left: 48px;
      margin-bottom: 55px;
    }

    .sites-text-header{
      font-family: 'Lato';
      font-style: normal;
      font-weight: 700;
      font-size: 16px;
      line-height: 19px;
      color: #939393;
      margin-bottom: 33px;
    }

    

    // in disabled state
    .dx-widget.dx-checkbox.dx-state-disabled {
      background-color: transparent!important;
      
      // border-color: gray !important;
    }
    .dx-checkbox.dx-checkbox-checked.dx-state-disabled .dx-checkbox-icon, .dx-checkbox.dx-checkbox-checked.dx-state-readonly .dx-checkbox-icon, .dx-checkbox.dx-checkbox-indeterminate.dx-state-disabled .dx-checkbox-icon, .dx-checkbox.dx-checkbox-indeterminate.dx-state-readonly .dx-checkbox-icon {
      background-color: transparent!important;
      color: transparent!important  ;
      // border: 3px solid #757575!important;
    }
    // .dx-checkbox-icon:checked{
    //   border: 3px solid red!important;
    // }
    // .dx-widget.dx-checkbox.dx-checkbox-checked.dx-state-disabled{
    //   display: none;
    // }
    // .dx-checkbox.dx-state-disabled, .dx-checkbox.dx-state-readonly{
    //   display: none;
    // }

    ul.dx-treeview-node-container.dx-treeview-node-container-opened {
      margin-left: 27px !important;
    }

    .dx-checkbox + .dx-treeview-node-container {
      margin-left: 27px !important;
    }

    // .dx-treeview-node{
    //   border-bottom: 1px solid #e0e0e0 !important;
    // }

    .dx-treeview-item-with-checkbox .dx-treeview-item {
      border-bottom: 1px solid #e0e0e0 !important;
      // padding-top: 16px;
      // padding-bottom: 16px;
    }
  }
  .addTansaction{
    transition: all .3s ease;
  }

  .alignModalCenter{
    margin-top: 130px;
  }

  .alignAlertModalCenter{
    margin-top: 240px;
  }
}
</style>