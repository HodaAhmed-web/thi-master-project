<template>
  <section>

    <UserRoleChangedModal :permissionsData="permissionsData"/>

    <endSessionWithDiffAdminModal :sessionId="sessionId" :sessionName="sessionName" :diffAdminEndSessionName="diffAdminEndSession" />

  </section>
</template>
<script>

  import { mapActions, mapGetters } from "vuex";
  import UserRoleChangedModal from "@/components/users/UserRoleChangedModal";
  import endSessionWithDiffAdminModal from "@/components/emergency/endSessionWithDiffAdminModal";
  
  export default {
    name: "webSocketEvents",
    data () {
      return {
        diffAdminEndSession : '',
        sessionId : null,
        sessionName : null,
        permissionsData : null,
      }
    },
    components: {
      UserRoleChangedModal,
      endSessionWithDiffAdminModal,
    },
    computed: {
      ...mapGetters("authfack", [ "currentEntity", "userDetails" , "refreshDashboardGrid" ]),
      userEmail() {
        return this.userDetails && this.userDetails.email;
      },
    },
    methods: {
      ...mapActions("authfack", [ "updateUserRoleAfterChange", "fetchSocketDataToRefreshGrid" ]),
      ...mapActions("emergency", [ 
        "fetchSessionData", 
        "fetchAreasWithSession", 
        "fetchGridEmergencySessionsListData",
        "fetchIfHavePermissionWithSession",
      ]),
    },
    watch : {
      sessionId (value){
        console.log("sessionId value ", value);
      },
      sessionName(value){
        console.log("sessionName value ", value);
      },
    },
    created(){

      console.log("socket connected: ", this.$socket.connected);
      this.$socket.emit("message", "Socket Works From VUE!!!");
      this.$socket.emit("join", { entity: this.currentEntity.id });

    },
    sockets: {
      connect() {
        console.log("server connected");
      },
      disconnect() {
        console.log("server disconnected");
      },
      update(data) {
        console.log("update row", data);

        if(data.session){
          this.fetchSessionData({ 
            id: data.session, 
            params : {
              sites : [],
              areas : [],
            } 
          });
        } else if(data.entity_user_id && data.entity_user_id == this.userDetails.id && data.permitted_by != this.userDetails.id){
          console.log("this.userDetails111");
          this.permissionsData = null;
          this.updateUserRoleAfterChange({
            params : {
              entity_id : this.currentEntity.id,
              user_id : this.userDetails.user_id,
            }
          }).then( async (res)=>{
            // console.log('ressss',res);
            this.permissionsData = {
              sites : res.data.siteNames,
              userTypes : res.data.userTypeNames,
            }
            // console.log("permissionsData", this.permissionsData);
            setTimeout(()=>{
              this.$bvModal.show("changeRoleByDiffAdminModal");
            },400)
          });
        }
      },
      welcome(data) {
        console.log("welcome", data);
      },
      async pongUpdateUserRole(data) {
        this.permissionsData = null;
        console.log("pongUpdateUserRoleeeeee", data);
        // console.log("this.userDetails", this.userDetails);
        if(data.data && data.data.user_id == this.userDetails.user_id && data.data.role_id != this.userDetails.role_id ){
          console.log("this.userDetails222");
          this.updateUserRoleAfterChange({
            params : {
              entity_id : data.data.entity,
              user_id : data.data.user_id,
            }
          }).then( async (res)=>{
            // console.log('ressss',res);
            this.permissionsData = {
              oldRole : data.data.oldRole,
              newRole : data.data.newRole,
              sites : res.data.siteNames,
              userTypes : res.data.userTypeNames,
            }
            // console.log("permissionsData", this.permissionsData);
            setTimeout(()=>{
              this.$bvModal.show("changeRoleByDiffAdminModal");
            },400)
          });
        }

      },
      pongEndSessionDiffAdmin(data) {
        console.log("pongEndSessionDiffAdmin", data.data);
        if(data.data.user.email != this.userEmail){
          this.fetchSessionData({
            id: data.data.sessionId,
            params : {
              sites : [],
              areas : [],
            },
          }).then(()=>{
            this.fetchIfHavePermissionWithSession(data.data.sessionId).then((res)=>{
              if(res && res.data){
                this.diffAdminEndSession = data.data.user.fullName;
                this.sessionId = data.data.sessionId;
                this.sessionName = data.data.sessionName;
                this.$bvModal.show("endSessionWithDiffAdminModal");
                this.fetchAreasWithSession();
                this.fetchGridEmergencySessionsListData();
              }
            });
          });         
        }
      },
    },
  }
</script>