// Function to return the first element in an array

export const getFirstElement = (arr) => {

  if (!arr.length) throw new Error('Array cannot be empty');

  return arr[0];

};
