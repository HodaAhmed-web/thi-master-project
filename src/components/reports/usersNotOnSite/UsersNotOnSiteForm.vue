<template>
    <section>
        <div class="usersNotOnSite-form">
            <!-- Sites dropdown -->
            <div class="sites-options">
                <VpTreeselect zIndex="100" :showPlaceholderIcon="true" width="416" :showOptionsBorder="true" :showNoResults="true"
                    v-model="sitesValue" :isLoading="sitesLoading" :options="sites" :allowEmpty="true" :show-labels="true" :isMultiple="true"
                    label="Site" :disabled="!sites.length"  noResultMessage="No results found" @input="changeSitesValue"/>
                <p class="noUserTypesInFlow" v-if="isNoUserTypes && !userTypes.length">
                    Note: No user types are permitted to enter the selected sites, please check again.
                </p>
            </div>

            <!-- UserType treelist -->
            <div class="userTypes-users-not-on-site d-flex">
                    <VpTreeselect zIndex="100" :showPlaceholderIcon="true" width="416" :showOptionsBorder="true" :showNoResults="true"
                    v-model="userTypesValue" :isLoading="userTypesLoading" :options="userTypes" :allowEmpty="true" :show-labels="true" :isMultiple="true"
                    label="User Type" :disabled="!sitesValue.length || isDisabledUserTypes"  noResultMessage="No results found" />
           </div>
               
            <div class="generate-users-report">
                <button  class="btn generatebutton-default" :class="{ 'disabled-cursor':!sitesValue.length || !userTypesValue.length }"
                type="submit"  @click="generateUsersReport" :disabled="!sitesValue.length || !userTypesValue.length">
                    Generate
                </button>
            </div>

        </div>
    </section>
</template>
  
<script>
    import { mapActions, mapGetters } from "vuex";
    export default {
        name: "usersNotOnSiteForm",
        title: "Users not on site",
        data() {
            return {
                sitesValue: [],
                userTypesValue: [],
                sites: [],
                userTypes: [],
                isNoUserTypes : false,
                sitesLoading : true,
                userTypesLoading : false,
                isDisabledUserTypes : false,
            };
        },
        components: {
            // Treeselect,
        },
        watch:{
            getUserTypesBySitesIds(data){
                let items = [];
                if(data && data.length){
                    items = data.map((item) => {
                        if (item.children.length) {
                            item.children.map((child) => {
                                Object.assign(child, { label: child.name });
                            });
                        } else {
                            delete item.children;
                        }
                        return Object.assign(item, { label: item.name });
                    });
                    this.isDisabledUserTypes = false;
                }else this.isNoUserTypes = true;
                
                this.userTypes = items;
            },
        },
        computed: {
            ...mapGetters("sites", [ "getSites" ]),
            ...mapGetters("userType", [ "getUserTypesBySitesIds" ]),
        },
        methods: {
            ...mapActions("sites", [ "fetchSites" ]),
            ...mapActions("userType", [ "fetchUserTypesBySitesIds" ]),
            changeSitesValue(){
                const { fetchUserTypesBySitesIds, sitesValue } = this;
                this.userTypes = [];
                this.userTypesValue = [];
                this.userTypesLoading = false;
                this.isNoUserTypes = false;
                if(sitesValue.length){
                    this.isDisabledUserTypes = true;
                    this.userTypesLoading = true;
                    setTimeout(()=>{
                        fetchUserTypesBySitesIds({
                            params : {
                                usersNotOnSite : true,
                                site_ids : sitesValue,
                            }
                        }).then(()=>{
                            this.userTypesLoading = false;
                        });
                    },1000);
                }
            },
            generateUsersReport() {
                this.$emit("usersNotOnSiteSubmitForm", {
                    sites : this.sitesValue,
                    userTypes : this.userTypesValue,
                });
            },
        },
        beforeMount() {
            this.fetchSites().then((data)=>{
                const sitesList =
                    data?.data?.filter((site) => site.areas_count > 0) || [];
                this.sitesLoading = false;
                this.sites = sitesList;
            });
        },
    };
  </script>
  
<style lang="scss">
    .sites-options, .userTypes-users-not-on-site {
        position: relative;
    }
    .usersNotOnSite-form {
        min-height: 627px !important;
        background-color: white;
        padding-top: 47px;
        padding-left: 39px;
        border-radius: 8px;

       
    
    }    
    .generate-users-report{
        background: #ffff;
        .generatebutton-default{
            background: #103F5E;
            margin-top: 435px;
            border-radius: 18.5px;
            width:151px;
            height: 37px;
            margin-bottom:45px;
            border:none;
            font-family: 'Lato';
            font-style: normal;
            font-weight: 500;
            font-size: 16px;
            line-height: 17px;
            text-align: center;
            letter-spacing: 0.25px;
            color: #FFFFFF;
        }
    }

    .disabled-cursor{
        cursor: not-allowed;
    }
    .disabledUserTypes{
        opacity: 0.3;
        cursor: not-allowed;
    }
    .noUserTypesInFlow{
        width: 415px;
        font-family: 'Lato';
        font-style: normal;
        font-weight: 700;
        font-size: 14px;
        line-height: 22px;
        letter-spacing: 0.25px;
        color: #939393;
        opacity: 0.8;
        margin-bottom: 17px !important;
    }
    .userTypes-users-not-on-site{
        margin-top : 10px;
    }
    .highZIndex{
        z-index: 99;
    }
</style>
  
<style lang="scss" scoped>
::v-deep {
  .vue-treeselect__menu::-webkit-scrollbar {
    width: 9px;
    height: 30px !important;
  }
  .vue-treeselect__menu::-webkit-scrollbar-track {
    background: #c7c7c7;
    padding-top: 30px !important;
    border-radius: 8.5px;
    -webkit-box-shadow: #ffff;
    margin-top: 21px !important;
    margin-bottom: 13px !important;
  }
  .vue-treeselect__menu::-webkit-scrollbar-thumb {
    background: #666666;
    border-radius: 8.5px;
  }
  .vue-treeselect__list {
    width: 406px;
  }
  .vue-treeselect__option {
    border-top: 1px solid #7070701f;
    padding-right: 10px;
  }
  .vue-treeselect__label {
    font-size: 16px;
    font-weight: 400;
    font-size: 16px;
    font-family: lato;
    color: #787878;
    padding-left: 12px;
    padding-top: 10px;
    padding-bottom: 10px;
  }
  .vue-treeselect__list-item {
    width: 98% !important;
  }

  .vue-treeselect__list:first-of-type
    > .vue-treeselect__list-item:first-of-type
    > .vue-treeselect__option:first-of-type {
    border-top: none;
  }
  .vue-treeselect__input-container {
    font-size: 16px;
    margin-top: 15px;
    padding-left: 65px;
  }
  .vue-treeselect__checkbox {
    background-color: #ffffff !important;
    padding: 5px !important;
    border: 3px solid #9f9f9f !important;
    border-radius: 3px !important;
    width: fit-content !important;
    height: fit-content !important;
  }
  .vue-treeselect__checkbox--checked {
    background-color: #757575 !important;
    border: solid #757575 3px !important;
  }
  .vue-treeselect__check-mark,
  .vue-treeselect__minus-mark {
    background-color: #757575 !important;
    border: none !important;
  }
  .vue-treeselect--disabled .vue-treeselect__placeholder {
    opacity: 0.3;
    margin-left: 22px;
  }
  .disabled-svg {
    opacity: 0.3;
  }
}
</style>
