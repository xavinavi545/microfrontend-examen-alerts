
    export type RemoteKeys = 'alertSender/AlertButtons';
    type PackageType<T> = T extends 'alertSender/AlertButtons' ? typeof import('alertSender/AlertButtons') :any;