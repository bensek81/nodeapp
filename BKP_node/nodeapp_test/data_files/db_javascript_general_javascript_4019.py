==============================
 react native flatlist horizontal scroll  
==============================
<FlatList   horizontal   pagingEnabled={true}   showsHorizontalScrollIndicator={false}   legacyImplementation={false}   data={this.props.photos}   renderItem={item => this.renderPhoto(item)}   keyExtractor={photo => photo.id}   style={{width: SCREEN_WIDTH + 5, height:'100%'}} />
  
==============================
4019 at  Tue Oct 12 2021 13:32:58 GMT+0100 (GMT+01:00)
==============================
