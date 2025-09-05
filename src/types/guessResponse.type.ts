export type GuessResponse = {
    championObject : {
        id: string;
        name: string;
        gender: string;
        position: string;
        specy: string;
        resource: string;
        range_type: string;
        region: string;
        year_of_release: number;
        image_url: string;
    },

    correctGender : boolean,
    correctPosition : boolean,
    correctSpecy : boolean,
    correctResource : boolean,
    correctRangeType : boolean,
    correctRegion: boolean,
    correctName: boolean,
    correctAnswer: boolean,
    correctYearOfRelease: boolean,
    yearHint : string;
}