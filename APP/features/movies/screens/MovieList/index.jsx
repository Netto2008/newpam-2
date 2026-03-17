import React from "react";
import { View, Flatlist, Text } from "react-native";
import { useNavigation } from "@react-navigation/native";
import { useMovies } from "../../hooks/useMovies";
import MovieCard from "../../components/MovieCard";
import ROUTES from "../../../../routes";

export default function MovieList() {
    const {movies, loading} = useMovies();
    const navigation = useNavigation(); 

    if (loading) {
        return  <Text>Carregando...</Text>;}

    return (
        <View style={{ flex: 1, padding: 16 }}>
            <Flatlist
            style={{ flex: 1 }}
            data={movies}
            keyExtractor={(item) => item.id.toString()}
            numColumns={2}
            columnWrapperStyle={{ justifyContent: "space-between"}}
            renderItem={({ item }) => (
                <MovieCard 
                movie={item} 
                width={"45vw"}
                />
            )}
            />    
        </View>
    );
  }
            
            