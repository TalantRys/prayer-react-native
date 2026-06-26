import { ColumnsList, useGetColumnsByDeskQuery } from '@entities/columns';
import { useGetMyDeskQuery } from '@entities/desks';
import { skipToken } from '@reduxjs/toolkit/query/react';
import { AppRoutes } from '@shared/constants';
import { globalStyles } from '@shared/styles';
import { EmptyData, OpenModalButton, Sketch, UILoader } from '@shared/ui';
import { StyleSheet, View } from 'react-native';

export default function MyDesk() {
  const { data, isSuccess } = useGetMyDeskQuery();
  const { data: deskData, isLoading } = useGetColumnsByDeskQuery(
    isSuccess ? { id: data?.id } : skipToken,
  );
  const isEmpty = deskData?.data?.length === 0;

  return isEmpty ? (
    <EmptyData Icon={Sketch} text={"You haven't created any column."} />
  ) : (
    <View style={[globalStyles.flex, globalStyles.padH]}>
      <OpenModalButton route={AppRoutes.ColumnForm} />
      {isLoading ? (
        <View style={styles.loader}>
          <UILoader size={'large'} dark />
        </View>
      ) : (
        <ColumnsList data={deskData?.data} />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  loader: {
    justifyContent: 'center',
    alignItems: 'center',
    flex: 1,
  },
});
