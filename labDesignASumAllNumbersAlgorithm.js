function sumAll(arr) {
    let sum = 0;
    let first = 0;
    let last = 0;
  
    if(arr[0] > arr[1]) {
      first = arr[1];
      last = arr[0];
    }else {
      first = arr[0];
      last = arr[1];
    }
    for(let i = first; i <= last; i++) {
      sum+= i;
    }
    return sum;
  }