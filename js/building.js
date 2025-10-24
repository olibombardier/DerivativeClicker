function BuildingColumn(unit, buildings){
	this.unit = unit;
	this.buildings = buildings;
}

BuildingColumn.prototype.generateBuildings = function(mults){
	for (const i in this.buildings) {
		if(i == 0) continue;
		
		this.buildings[i - 1].owned += this.buildings.owned * mults[i] || 1.;
	}
}

BuildingColumn.prototype.getOwned = function(){
	return this.buildings[0].owned;
}

function Building(factor, moneyCost, proofCost, title){
	this.owned = 0;
	this.manual = 0;
	this.factor = factor;
	this.title = title;
	this.moneyCost = moneyCost;
	this.proofCost = proofCost;
}

Building.prototype.add = function(num){
	this.owned += num;
}

function CurrBuyable(cost, text){
	this.owned = false;
	this.cost = cost; //cost is an array of length 6
}

CurrBuyable.prototype.buy = function(){
	this.owned = true;
}

function Achievement(name, text, condition){
	this.achieved = false;
	this.name = name;
	this.text = text;
	this.condition = new Function("return " + condition + ";");
	this.time = undefined;
}