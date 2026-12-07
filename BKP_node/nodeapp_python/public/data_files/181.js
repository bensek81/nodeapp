181

Tue Oct 12 2021 11:27:45 GMT+0000 (temps universel coordonné)

 Python IRR calculation

irr1 = np.irr(project1_cf["cf"]) irr2 = np.irr(project2_cf["cf"]) irr_df = pd.DataFrame({
    "Name": ["Project1", "Project2"],
    "IRR": [irr1, irr2]
}) print(irr_df)

