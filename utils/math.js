export function fibonacci(n) {
  if (n < 1) throw new Error("Invalid fibonacci input");
  const arr = [0, 1];
  for (let i = 2; i < n; i++) {
    arr.push(arr[i-1] + arr[i-2]);
  }
  return n === 1 ? [0] : arr.slice(0, n);
}

export function isPrime(n) {
  if (n < 2) return false;
  for (let i = 2; i*i <= n; i++)
    if (n % i === 0) return false;
  return true;
}

export function lcmTwo(a,b){
  return (a*b)/hcfTwo(a,b);
}

export function hcfTwo(a,b){
  return b === 0 ? a : hcfTwo(b, a%b);
}

export function lcmArray(arr){
  return arr.reduce((a,b)=>lcmTwo(a,b));
}

export function hcfArray(arr){
  return arr.reduce((a,b)=>hcfTwo(a,b));
}
