function mergeSort(array) {
	if (array.length === 1 || array.length === 0) {
		return array;
	} else {
		const middleIndex = Math.floor(array.length / 2);
		const leftArray = mergeSort(array.slice(0, middleIndex));
		const rightArray = mergeSort(array.slice(middleIndex));
		const sortedArray = [];

		while (leftArray.length >= 1 && rightArray.length >= 1) {
			if (leftArray[0] <= rightArray[0]) {
				sortedArray.push(leftArray.shift());
			} else {
				sortedArray.push(rightArray.shift());
			}
		}
		while (leftArray.length > rightArray.length) {
			sortedArray.push(leftArray.shift());
		}
		while (leftArray.length < rightArray.length) {
			sortedArray.push(rightArray.shift());
		}

		return sortedArray;
	}
}

console.log(mergeSort([]));
console.log(mergeSort([73]));
console.log(mergeSort([1, 2, 3, 4, 5]));
console.log(mergeSort([3, 2, 1, 13, 8, 5, 0, 1]));
console.log(mergeSort([105, 79, 100, 110]));

console.log(mergeSort([1, 4, 2, 3, 5]));
console.log(mergeSort([5, -1, 5, 0, -7]));

const original = [3, 1, 2];
console.log(mergeSort(original));
console.log(original);
