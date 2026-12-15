import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace certifyConstructionReady {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    constructionReady: {
      displayName: 'ConstructionReady';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    drawingCode: {
      displayName: 'DrawingCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastModifiedAt: {
      displayName: 'LastModifiedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    revisionCount: {
      displayName: 'RevisionCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    title: {
      displayName: 'Title';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Marks a technical drawing as construction-ready, reserved for licensed designer certification.
   */
  export interface Params {
    readonly constructionReady?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly drawingCode: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastModifiedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly revisionCount: ActionParam.PrimitiveType<'integer'>;

    readonly title: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a technical drawing as construction-ready, reserved for licensed designer certification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: certifyConstructionReady.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<certifyConstructionReady.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a technical drawing as construction-ready, reserved for licensed designer certification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [constructionReady]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} drawingCode
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastModifiedAt]
 * @param {ActionParam.PrimitiveType<"integer">} revisionCount
 * @param {ActionParam.PrimitiveType<"string">} title
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface certifyConstructionReady extends ActionDefinition<certifyConstructionReady.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'certifyConstructionReady';
    description: 'Marks a technical drawing as construction-ready, reserved for licensed designer certification.';
    displayName: 'Certify Construction Ready';
    modifiedEntities: {
      TechnicalDrawing: {
        created: true;
        modified: false;
      };
    };
    parameters: certifyConstructionReady.ParamsDefinition;
    rid: 'ri.action.certify-construction-ready';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'certify-construction-ready';

    signatures: certifyConstructionReady.Signatures;
  };
  apiName: 'certifyConstructionReady';
  type: 'action';
  unsanitizedApiName: 'certify-construction-ready';
  osdkMetadata: typeof $osdkMetadata;
}

export const certifyConstructionReady: certifyConstructionReady = {
  apiName: 'certifyConstructionReady',
  type: 'action',
  unsanitizedApiName: 'certify-construction-ready',
  osdkMetadata: $osdkMetadata,
};
