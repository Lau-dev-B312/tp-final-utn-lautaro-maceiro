export const getColorFromName = (name) => {
  
  const colorPairs = [
    { bg: '#3a2028', text: '#e95a7b' }, 
    { bg: '#3a2f1c', text: '#e8b85b' }, 
    { bg: '#1c3629', text: '#45c479' }, 
    { bg: '#1c323f', text: '#5baed5' }, 
    { bg: '#2b2341', text: '#9a7ad8' }, 
    { bg: '#392131', text: '#e6689d' }, 
  ];
  let hash = 0;
  for (let i = 0; i < name.length; i++) {
    hash = name.charCodeAt(i) + ((hash << 5) - hash);
  }
  return colorPairs[Math.abs(hash) % colorPairs.length];
};
