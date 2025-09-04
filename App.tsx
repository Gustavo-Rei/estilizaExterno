import { View, Text} from "react-native";
import {styles} from "./styles";

const App= () => {
  return(
    <View style={styles.container}>
      <Text style={styles.headerText}>Testando o Santos levou 6...</Text>
      <View style={styles.ball}></View>
    </View>
  );
}

export default App;