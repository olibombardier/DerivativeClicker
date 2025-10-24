import { computed } from 'vue'

const template = document.getElementById("inventoryButtonTemplate").innerHTML;

export default{
    props: ['title', 'power', 'unit', 'building'],
    setup(props) {
        const costsText = computed(() =>{
            if (props.building.moneyCost > 0 ){
                if(props.building.proofCost > 0){
                    return `$${props.building.moneyCost} and ${props.building.proofCost} proof`;
                }
                return `$${props.building.moneyCost}`;
            }
            return `${props.building.proofCost} proof`;
        });

        return {costsText, unit: props.unit, power: props.power, title: props.title };
    },
    template
}