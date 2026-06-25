import { Columns } from '@shared/api';
import { globalStyles } from '@shared/styles';
import { Spacer } from '@shared/ui';
import SpriteBackground from '@shared/ui/SpriteBackground';
import React from 'react';
import { FlatList, StyleSheet } from 'react-native';
import { KeyboardAwareScrollView } from 'react-native-keyboard-controller';
import Column from './Column';

interface ColumnsListProps {
  data?: Columns[];
}
const ColumnsList = ({ data }: ColumnsListProps) => {
  return (
    <SpriteBackground style={styles.columnsListWrapper}>
      <FlatList
        data={data}
        renderItem={({ item }) => (
          <Column
            id={item.id}
            title={item.title}
            onColumnDelete={() => console.log(item.id)}
          />
        )}
        keyExtractor={item => item.id.toString()}
        ItemSeparatorComponent={<Spacer size={12} />}
        style={styles.columnsList}
        renderScrollComponent={props => (
          <KeyboardAwareScrollView
            {...props}
            bottomOffset={60}
            contentContainerStyle={globalStyles.flexGrow}
          />
        )}
      />
    </SpriteBackground>
  );
};

export default ColumnsList;

const styles = StyleSheet.create({
  columnsListWrapper: { paddingVertical: 24, paddingHorizontal: 16 },
  columnsList: { overflow: 'visible' },
});
