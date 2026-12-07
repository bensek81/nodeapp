321

Mon Oct 04 2021 19:24:32 GMT+0100 (GMT+01:00)

  code-examples  javascript  cocktail sort javascript  ?

function cocktailSort(arr) {
    let left = 0;
    let right = arr.length - 1;
    let hasSwapped = false;
    let outerLoopIterationCount = 0;
    while (left < right) {
        outerLoopIterationCount++;
        for (let i = left; i < right; i++) {
            if (arr[i] > arr[i + 1]) {
                swap(arr, i, i + 1);
                hasSwapped = true;
            }
        }
        right--;
        for (let i = right; i > left; i--) {
            if (arr[i] < arr[i - 1]) {
                swap(arr, i, i - 1);
                hasSwapped = true;
            }
        }
        left++;
        if (!hasSwapped) {
            return outerLoopIterationCount;
        } else {
            hasSwapped = false;
        }
    }
    return outerLoopIterationCount;
}

