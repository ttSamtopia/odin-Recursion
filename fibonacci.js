function fibs(n) {
	const result = [];
	for (let i = 0; i < n; i++) {
		if (i < 2) {
			result.push(i);
		} else {
			result.push(result[i - 1] + result[i - 2]);
		}
	}
	return result;
}

// console.log(fibs(8)); // [0, 1, 1, 2, 3, 5, 8, 13]
// console.log(fibs(0)); // []
// console.log(fibs(1)); // [0]
// console.log(fibs(2)); // [0, 1]
// console.log(fibs(-3)); // []



function fibsRec(n) {
	if (n <= 0) return [];
	else if (n === 1) return [0];
	else if (n === 2) return [0, 1];
	else {
		const array = fibsRec(n - 1);
		array.push(array.at(-1) + array.at(-2));
		return array;
	}
}

// console.log(fibsRec(8)); // [0, 1, 1, 2, 3, 5, 8, 13]
// console.log(fibsRec(0)); // []
// console.log(fibsRec(1)); // [0]
// console.log(fibsRec(2)); // [0, 1]
// console.log(fibsRec(-3)); // []



// console.log(fibs(3));
// console.log(fibsRec(3));
// console.log(fibs(20));
// console.log(fibsRec(20));
// console.log(fibs(100000));
// console.log(fibsRec(100000));