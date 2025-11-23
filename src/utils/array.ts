export const array={
  /** move([1,2,3], 0, 2) will return [3,2,1]  */
  move:(arr: any[], oldIndex: number, newIndex: number)=>{
    if (newIndex >= arr.length) {
      let i = newIndex - arr.length + 1;
      while (i--) {
        arr.push(undefined);
      }
    }
    arr.splice(newIndex, 0, arr.splice(oldIndex, 1)[0]);
    return arr;
  },
}

/**
 * Untuk mengambil Object atau ArryOfObject dengan stringPath
 * 
const data = {
  "data": {
    "user": {
      "name": "dinej",
      "age": 20
    }
  }
};

console.log(getDataByPath(data, "data.user.name")); //-> "dinej"
 */
export function getDataByPath(obj: any | any[], path: string): any {
  const keys = path.split(".");

  const getValue = (item: any) =>
    keys.reduce((acc, key) => (acc && acc[key] !== undefined ? acc[key] : undefined), item);

  if (Array.isArray(obj)) {
    return obj.map(getValue);
  }

  return getValue(obj);
}
