import { computed } from 'vue'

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
    template: `
    <template>
		<td class="button" onmousedown="buyBuilding('test')">
			<h3>{{title}}</h3>
			<p>{{power}}{{unit}}/tick</p>
			<p>Costs {{costsText}}</p>
			<p>Owned: {{ building.owned }} ({{ building.manual }})</p>
		</td>
	</template>
    `
}