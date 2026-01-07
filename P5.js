function removeDupe(arr) {
    let result = [];

    for (let i = 0; i < arr.length; i++) {
        if (!result.includes(arr[i])) {
            result.push(arr[i]);
        }
    }

    return result;
}

// Example
console.log(removeDupe([1, 2, 2, 3, 4, 4]));
console.log(removeDupe(["apple", "banana", "apple", "orange"]));