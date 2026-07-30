// merged two sorted array and result array also should be sorted.
const a = [1,3,5,7,9];
const b = [2,4,6,10];
//result = [1,2,3,4,5,6],7,9,10];

const mergedArray = (a,b) => {
    const m = a.length;
    const n = b.length;
    let result = [];
    let index = 0;
    let i = j = 0;
    
    while (i<m && j<n){
        if(a[i]<b[j]){
            result[index] = a[i];
            index++;
            i++;
        }else{
            result[index] = b[j];
            index++;
            j++;
        }
    }
    while (i<m){
        result[index] = a[i];
        index++;
        i++;
    }
    while (j<n){
        result[index] = b[j];
        index++;
        j++;
    }
    return result;
}

console.log(mergedArray(a,b));