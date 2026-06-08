export interface IAllCategoriesResponse {
    results:  number;
    metadata: Metadata;
    data:     ICategory[];
}

export interface ICategory {
    _id:       string;
    name:      string;
    slug:      string;
    image:     string;
    createdAt: Date;
    updatedAt: Date;
}

export interface Metadata {
    currentPage:   number;
    numberOfPages: number;
    limit:         number;
}
