<template>
    <div class="wrapper">
        <p  class="wonde-new-integration">New Integration for Wonde </p>
        <div>
            <h5 class="school-token">
                Do you have school Token API?
            </h5>
        </div>
        <div class="flex-row" style="margin-left:10px;margin-bottom:50px;width: 488px!important;">
            <b-form-group class="custom-radios custom-activeRadio space second" v-slot="{ ariaDescribedbyTwo }">
                <b-form-radio-group v-model="isExtraScenario" id="radio-group-2" class="integration-elements d-flex" :options="haveTokenOptions"
                    :aria-describedby="ariaDescribedbyTwo" name="radio-optionsTwo"></b-form-radio-group>
            </b-form-group>
        </div>
        <hr class="h-line" />
        <div class="action-btns">
            <button class="submit-btn btn btn-primary" size="md" @click="onSubmit" :disabled="getLoading">
                <!-- <i v-if="getLoading" class="bx bx-loader bx-spin font-size-16 align-middle mr-2 rounded"></i> -->
                <span>Next</span>
            </button>


            <button :class="{ 'cancel-auth': getReAuth }" class="btn btn-outline-danger"
                @click="$bvModal.hide('wondeFlow')">
                Cancel
            </button>
        </div>
    </div>
</template>
  
<script>
import { mapGetters, mapActions } from "vuex";
export default {
    components: {},
    data: function () {
        return {
            submitted: false,
            haveTokenOptions: [
                {
                    text: "I have the Token API",
                    value: 0,
                }, {
                    text: "I don't have the Token API",
                    value: 1,
                }
            ],
            isExtraScenario: 0
        };
    },

    methods: {
        ...mapActions("integration", [
            "setWondeHaveTokenValue"
        ]),
        onSubmit() {

            if (this.isExtraScenario) {
                this.$bvModal.show("extraScenario");
            } else {
                this.$bvModal.show("addIntegration");
            }
            this.$bvModal.hide('wondeFlow')
        },
    },
    computed: {
        ...mapGetters("modal", ["getModalInfo"]),
        ...mapGetters("integration", [
            "getLoading",
            "getModalState",
            "getReAuth",
            "getWondeHaveTokenValue"
        ]),
    },
    watch: {
        getModalState(state) {
            state == true && this.$bvModal.hide("wondeFlow");
        },
    },
    mounted() { },
    beforeMount() {

    },
};
</script>
<style lang="scss" scoped>
@import '../../assets/css/modal.scss';
</style>
  