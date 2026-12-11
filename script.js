//your JS code here. If required.
function findNumDays(year){
	 let yearN = Number(year);
	if((yearN%4)!==0){
		return 365;
	}else if(yearN%400!==0 && yearN%100===0){
		return 365;
	}else if(yearN%4===0){
		return 366;
	}
	return 365;
	
}

let year = prompt("Enter year");
alert(findNumDays(year));