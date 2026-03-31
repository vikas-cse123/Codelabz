

import Grid from "@mui/material/Grid";
import { useSelector } from "react-redux";
import EmptyTutorials from "../../../../helpers/emptyTutorials";
import Spinner from "../../../../helpers/spinner";
import TutorialCard from "./TutorialCard";

const BaseTutorialsComponent = ({ owner = "", ownerName = "", users = [] }) => {
  let user = useSelector(
    ({
      tutorials: {
        data: { user },
      },
    }) => user
  );

  const org = useSelector(
    ({
      tutorials: {
        data: { org },
      },
    }) => org
  );

  if (!user) user = users;

  if (user) {
    const index = [...user, ...org];
    const index_array = index.filter((e) => e.owner === owner);

    return (
      <div>
        <Grid container spacing={2}>
          {index_array[0]?.tutorials?.map((tutorial, index) => (
            <Grid
              item
              key={tutorial.tutorial_id || index}
              xs={12}
              sm={6}
              md={4}
              lg={3}
              xl={2}
            >
              <TutorialCard
                tutorialData={{
                  ...tutorial,
                  // ensure new props have safe defaults if missing from stored data
                  tut_tags: tutorial.tut_tags || [],
                  isPublished: tutorial.isPublished || false,
                }}
                loading={false}
              />
            </Grid>
          ))}

          {/* Loading skeletons while data arrives */}
          {index_array[0]?.tutorials === undefined &&
            [1, 2, 3, 4].map((n) => (
              <Grid item key={`skel-${n}`} xs={12} sm={6} md={4} lg={3} xl={2}>
                <TutorialCard
                  tutorialData={{
                    tutorial_id: "",
                    title: "",
                    summary: "",
                    owner: "",
                    tut_tags: [],
                    isPublished: false,
                  }}
                  loading={true}
                />
              </Grid>
            ))}

          {index_array.length === 0 && (
            <Grid item xs={12} sm={6} md={4} lg={3} xl={2}>
              <EmptyTutorials org={ownerName} orgHandle={owner} />
            </Grid>
          )}
        </Grid>
      </div>
    );
  } else {
    return (
      <Grid container justifyContent="center" alignItems="center">
        <Grid item xs={12} sx={{ textAlign: "center", py: 4 }}>
          <Spinner half />
        </Grid>
      </Grid>
    );
  }
};

export default BaseTutorialsComponent;