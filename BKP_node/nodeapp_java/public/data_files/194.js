194

Tue Oct 12 2021 12:00:39 GMT+0000 (temps universel coordonné)

 How to remove backstack fragment

You add to the back state from the FragmentTransaction and remove from the backstack using FragmentManager pop methods: FragmentManager manager = getActivity().getSupportFragmentManager();
FragmentTransaction trans = manager.beginTransaction();
trans.remove(myFrag);
trans.commit();
manager.popBackStack();

